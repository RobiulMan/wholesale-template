'use client';
import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import homechargerDark from '@/public/menu-icons/Home phone charger 1.png';

import darkitem from '@/public/heroimages/dark-item.png';
import { CategoryItem } from '@/types/types';
import homecharger from '@/public/heroimages/homecharger.webp';
import carcharger from '@/public/heroimages/carcharger.webp';
import wirelesscharger from '@/public/heroimages/wirelesscharger.webp';
import powerbank from '@/public/heroimages/powerbank.webp';
import datacable from '@/public/heroimages/datacable.webp';
import earphoneandspeaker from '@/public/heroimages/earphoneandspeaker.webp';
import carphoneholder from '@/public/heroimages/carphoneholder.webp';
import auxcable from '@/public/heroimages/auxcable.webp';
import multifunctional from '@/public/heroimages/multifunctional.webp';
import iphonescreenprotectors from '@/public/heroimages/iphonescreenprotectors.webp';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const categories: CategoryItem[] = [
  {
    id: 1,
    icon: homechargerDark,
    name: 'Home Chargers',
    href: '/categories/home-chargers',
    image: homecharger,
  },
  {
    id: 2,
    name: 'Car Chargers',
    href: '/categories/car-chargers',
    image: carcharger,
  },
  {
    id: 3,

    name: 'Wireless Chargers',
    href: '/categories/wireless-chargers',
    image: wirelesscharger,
  },
  {
    id: 4,

    name: 'Power Bank',
    href: '/categories/power-bank',
    image: powerbank,
  },
  {
    id: 5,

    name: ' Data Cable',
    href: '/categories/data-cable',
    image: datacable,
  },
  {
    id: 6,

    name: ' Earphones & Speaker',
    href: '/categories/earphones-and-speaker',
    image: earphoneandspeaker,
  },
  {
    id: 7,

    name: 'Car Phone Holder',
    href: '/categories/car-phone-holder',
    image: carphoneholder,
  },
  {
    id: 8,

    name: ' Multi Funcaitonal',
    href: '/categories/multi-funcaitonal',
    image: multifunctional,
  },
  {
    id: 9,
    name: ' Aux Cable',
    href: '/categories/aux-cable',
    image: auxcable,
  },
  {
    id: 10,

    name: 'Tempered Glass',
    href: '/categories/tempered-glass',
    image: iphonescreenprotectors,
  },
];

export default function HeroSection() {
  const [current, setCurrent] = React.useState(0);
  const [api, setApi] = React.useState<any>(null);

  React.useEffect(() => {
    if (!api) return;

    try {
      const idx = typeof api.selectedScrollSnap === 'function' ? api.selectedScrollSnap() : 0;
      setCurrent(typeof idx === 'number' ? idx : 0);
    } catch (e) {
      setCurrent(0);
    }

    const handleSelect = () => {
      const idx = typeof api.selectedScrollSnap === 'function' ? api.selectedScrollSnap() : 0;
      setCurrent(typeof idx === 'number' ? idx : 0);
    };

    api.on('select', handleSelect);
    return () => {
      api.off('select', handleSelect);
    };
  }, [api]);

  return (
    <div className=" h-screen bg-black relative ">
      <Carousel
        setApi={setApi}
        className="w-full h-full"
        opts={{
          align: 'start',
          loop: true,
        }}
      >
        <CarouselContent className="h-full">
          {categories.map((category) => {
            const imageSrc = category.image ?? darkitem;

            return (
              <CarouselItem
                key={category.id}
                className="h-screen w-full pl-0 basis-full"
              >
                <div className="relative w-full h-screen ">
                  <Image
                    src={imageSrc as any}
                    alt={category.name || 'hero'}
                    fill
                    sizes="100vw"
                    className="object-cover object-center"
                    priority={false}
                    unoptimized={false}
                  />

                  {/* Overlay (semi-transparent) */}
                  <div className="absolute inset-0 bg-black/20 pointer-events-none" />

                  {/* Content */}
                  <div className="absolute inset-0 bottom-0 flex flex-col items-center justify-center px-8 text-center z-20">
                    <div className="space-y-6 max-w-3xl">
                      <div className="space-y-4">
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight drop-shadow-2xl text-slate-100 ">
                          {category.name}
                        </h2>
                        <div className="h-1 w-24 bg-gradient-to-r from-green-400 to-green-600 mx-auto rounded-full" />
                      </div>

                      <p className="text-lg md:text-xl text-gray-200 drop-shadow-lg">
                        Discover our exclusive collection
                      </p>

                      <Button
                        asChild
                        size="lg"
                        className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full px-8 py-4 text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl cursor-pointer"
                      >
                        <a href={category.href}>Shop {category.name}</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        {/* Scroll Indicator */}
        <div className="absolute bottom-26 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="flex flex-col items-center gap-2">
            <p className="text-slate-200 text-sm font-medium">Scroll to explore</p>
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="hidden md:block">
          <CarouselPrevious className="  absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white h-14 w-14 border-0 rounded-full transition-all duration-300 backdrop-blur-sm" />
          <CarouselNext className="  absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white h-14 w-14 border-0 rounded-full transition-all duration-300 backdrop-blur-sm" />
        </div>

        {/* Dot Indicators */}
        <div className="absolute bottom-26 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {categories.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`transition-all duration-300 rounded-full backdrop-blur-sm ${
                index === current ? 'bg-green-500 w-8 h-3' : 'bg-white/40 hover:bg-white/60 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="absolute top-8 right-8 z-20 bg-black/50 text-white px-4 py-2 rounded-full backdrop-blur-sm font-semibold">
          {current + 1} / {categories.length}
        </div>
      </Carousel>
    </div>
  );
}
