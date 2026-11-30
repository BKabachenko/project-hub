import { Suspense } from 'react';

import Link from 'next/link';

import ThemeSwitcher from '@/shared/components/ui/ThemeSwitcher';

import HeaderNavigation from './components/HeaderNavigation';
import HeaderUserMenu from './components/HeaderUserMenu';
import HeaderNavigationSkeleton from './components/skeletons/HeaderNavigationSkeleton';
import HeaderUserMenuSkeleton from './components/skeletons/HeaderUserMenuSkeleton';

export const Header = () => {
  return (
    <header className='mb-10'>
      <div className='bg-card border-border mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto_auto] items-center rounded-lg border px-8 py-5'>
        <Link href={'/'}>
          <div className=''>Project Hub</div>
        </Link>

        <Suspense fallback={<HeaderNavigationSkeleton />}>
          <HeaderNavigation />
        </Suspense>

        <div className='mx-4'>
          <ThemeSwitcher />
        </div>

        <Suspense fallback={<HeaderUserMenuSkeleton />}>
          <HeaderUserMenu />
        </Suspense>
      </div>
    </header>
  );
};

export default Header;
