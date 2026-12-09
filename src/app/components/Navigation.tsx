'use client';

import React, { useContext, useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { CartContext } from '../../context/CartContext';
import Image from 'next/image';
import CartModal from './CartModal';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import animationData from '../../../public/images/shopping-bag.json';
import type { LottieRefCurrentProps } from 'lottie-react';
import { useSession, signOut } from 'next-auth/react';


const ShoppingBagIcon = forwardRef<{ closeAndWait: () => Promise<void> }, unknown>((props, ref) => {
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInitialMount = useRef(true);

  useImperativeHandle(ref, () => ({
    closeAndWait: async () => {
      setIsHovered(false);
      // Wait for close animation to finish
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }));

  useEffect(() => {
    if (!lottieRef.current) return;
    if (isInitialMount.current) return;
    
    if (isHovered) {
      lottieRef.current.playSegments([0, 40], true);
    } else {
      lottieRef.current.playSegments([67, 127], true);
    }
  }, [isHovered]);

  useEffect(() => {
    if (!lottieRef.current) return;
    lottieRef.current.goToAndStop(67, true);
    isInitialMount.current = false;
  }, []);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ width: 56, height: 56, cursor: 'pointer' }}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={false}
        autoplay={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
});
ShoppingBagIcon.displayName = 'ShoppingBagIcon';

const Navigation = () => {
  const router = useRouter();
  const pathname = usePathname();
  const bagIconRef = useRef<{ closeAndWait: () => Promise<void> }>(null);
  const cartContext = useContext(CartContext);
  const { data: session, status } = useSession();
  const [isClient, setIsClient] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [, setPrevPrice] = useState(0);
  const [prevItemCount, setPrevItemCount] = useState(0);
  const [shouldAnimateCart, setShouldAnimateCart] = useState(false);
  const [isInitialMount, setIsInitialMount] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Resolve admin status for the current user (drives the Admin nav link + badge).
  useEffect(() => {
    if (status !== 'authenticated') {
      setIsAdmin(false);
      return;
    }
    let cancelled = false;
    fetch('/api/admin/me')
      .then((res) => res.json())
      .then((data) => { if (!cancelled) setIsAdmin(Boolean(data?.isAdmin)); })
      .catch(() => { if (!cancelled) setIsAdmin(false); });
    return () => { cancelled = true; };
  }, [status]);

  useEffect(() => {
    if (cartContext?.totalPrice !== undefined) {
      setPrevPrice(cartContext.totalPrice);
    }
  }, [cartContext?.totalPrice]);

  useEffect(() => {
    if (isClient && cartContext && cartContext.cart) {
      const currentCount = cartContext.cart.reduce((total, item) => total + item.quantity, 0);
      if (isInitialMount) {
        setPrevItemCount(currentCount);
        setIsInitialMount(false);
      } else if (currentCount > prevItemCount) {
        setShouldAnimateCart(true);
        setTimeout(() => setShouldAnimateCart(false), 300);
        setPrevItemCount(currentCount);
      } else if (currentCount !== prevItemCount) {
        setPrevItemCount(currentCount);
      }
    }
  }, [cartContext, isClient, isInitialMount, prevItemCount]);

  // The launch-lock page is a standalone full-screen surface — no store chrome.
  if (pathname === '/launch') {
    return null;
  }

  if (!cartContext || cartContext.cart === null) {
    return null;
  }

  const { cart } = cartContext;

  if (!isClient) {
    return null;
  }

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <>
      <nav className="sticky top-0 z-[10000] bg-hackclub-cream/90 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex justify-between items-center h-16">
            {/* Left: logo + main links */}
            <div className="flex items-center gap-4 sm:gap-8">
              <button
                className="flex items-center bg-none border-none p-0 cursor-pointer"
                aria-label="Hack Club Shop home"
                onClick={async () => {
                  await bagIconRef.current?.closeAndWait();
                  router.push('/');
                }}
              >
                <ShoppingBagIcon ref={bagIconRef} />
              </button>
              <Link
                href="/shop"
                className={`font-bold text-base sm:text-xl transition-colors hover:text-hackclub-red ${pathname === '/shop' ? 'text-hackclub-red' : 'text-hackclub-dark'}`}
              >
                Merch
              </Link>
              <a
                href="https://hackclub.com/philanthropy/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-base sm:text-xl text-hackclub-dark transition-colors hover:text-hackclub-red"
              >
                Donate
              </a>
              <Link
                href="/#faq"
                className="font-bold text-base sm:text-xl text-hackclub-dark transition-colors hover:text-hackclub-red"
              >
                FAQ
              </Link>
              {session && isAdmin && (
                <div className="hidden md:flex items-center gap-8">
                  <Link href="/submit" className="font-bold text-base sm:text-xl text-hackclub-red hover:text-hackclub-orange transition-colors">Submit</Link>
                  <Link href="/orders" className="font-bold text-base sm:text-xl text-hackclub-dark hover:text-hackclub-red transition-colors">Orders</Link>
                  <Link href="/admin" className="font-bold text-base sm:text-xl text-hackclub-red hover:text-hackclub-orange transition-colors">Admin</Link>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4">
              {status === 'loading' ? (
                <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
              ) : session ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                  >
                    {session.user?.image ? (
                      <Image
                        src={session.user.image}
                        alt={session.user.name || 'User'}
                        width={32}
                        height={32}
                        className="rounded-full border-2 border-hackclub-red"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-hackclub-red flex items-center justify-center text-white font-bold text-sm">
                        {session.user?.name?.charAt(0) || '?'}
                      </div>
                    )}
                    <span className="hidden sm:inline text-hackclub-slate font-bold">
                      {session.user?.name?.split(' ')[0]}
                    </span>
                  </button>

                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-hackclub-dark truncate">{session.user?.name}</p>
                          {isAdmin && (
                            <span className="text-[10px] font-black uppercase tracking-wide bg-hackclub-red/10 text-hackclub-red px-1.5 py-0.5 rounded">
                              Admin
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-hackclub-slate truncate">{session.user?.email}</p>
                      </div>
                      {isAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setShowUserMenu(false)}
                          className="block px-4 py-2 text-hackclub-dark hover:bg-gray-50 font-bold transition-colors"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={() => signOut()}
                        className="w-full text-left px-4 py-2 text-hackclub-red hover:bg-gray-50 font-bold transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                // No public sign-in button: the shop is guest-only (everyone
                // pays cash without an account). Admins sign in via /auth/signin
                // or by visiting /admin, which prompts automatically.
                null
              )}

            <motion.button
              data-cart-button
              onClick={() => setIsCartOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={shouldAnimateCart ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3 }}
              aria-label={`Cart, ${itemCount} item${itemCount === 1 ? '' : 's'}`}
              className="flex items-center gap-2 bg-hackclub-dark hover:bg-black text-white pl-4 pr-2 py-1.5 rounded-full font-bold text-sm transition-colors"
            >
              <span>Cart</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={itemCount}
                  initial={shouldAnimateCart ? { y: -8, opacity: 0 } : false}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 8, opacity: 0 }}
                  className="grid place-items-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-hackclub-red text-white text-xs font-black"
                >
                  {itemCount}
                </motion.span>
              </AnimatePresence>
            </motion.button>
            </div>
          </div>
        </div>
      </nav>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Navigation;