import { Skeleton } from '@/shared/components/ui/skeleton';

export const HeaderUserMenuSkeleton = () => {
  return (
    <div className={'flex items-center justify-center'} aria-hidden={true}>
      <Skeleton className={'size-8 rounded-lg'} />
    </div>
  );
};

export default HeaderUserMenuSkeleton;
