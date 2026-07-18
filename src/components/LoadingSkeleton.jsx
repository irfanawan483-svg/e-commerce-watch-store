export function ProductCardSkeleton() {
    return (
        <div className="glass rounded-xl overflow-hidden">
            <div className="aspect-square skeleton" />
            <div className="p-4 space-y-3">
                <div className="h-3 w-16 skeleton" />
                <div className="h-5 w-3/4 skeleton" />
                <div className="h-5 w-1/3 skeleton" />
            </div>
        </div>
    );
}

export function CartItemSkeleton() {
    return (
        <div className="flex gap-4 p-4">
            <div className="w-20 h-20 skeleton rounded-md" />
            <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 skeleton" />
                <div className="h-3 w-1/2 skeleton" />
                <div className="h-4 w-1/3 skeleton" />
            </div>
        </div>
    );
}

export function HeroSkeleton() {
    return (
        <div className="h-screen w-full skeleton" />
    );
}

export function DetailSkeleton() {
    return (
        <div className="max-w-[1440px] mx-auto px-5 md:px-20 py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="aspect-square skeleton rounded-xl" />
                <div className="space-y-6">
                    <div className="h-4 w-24 skeleton" />
                    <div className="h-10 w-3/4 skeleton" />
                    <div className="h-8 w-1/3 skeleton" />
                    <div className="h-24 w-full skeleton" />
                    <div className="h-12 w-48 skeleton" />
                </div>
            </div>
        </div>
    );
}
