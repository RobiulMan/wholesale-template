'use client';
import { ChevronDown, Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Link from 'next/link';
import Logo from './Logo';
import FloatingThemeToggle from './buttons/FloatingThemeToggleButton';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { DropdownMenuSeparator } from '@radix-ui/react-dropdown-menu';
import { NavLink, MobileNavLink } from './buttons/NavLinkButton';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';

const categoiresMenu = [
  {
    name: 'Home Chargers',
    href: '/categories/home-chargers',
  },
  {
    name: 'Car Chargers',
    href: '/categories/car-chargers',
  },
  {
    name: ' Wireless Chargers',
    href: '/categories/wireless-chargers',
  },
  {
    name: ' Power Bank',
    href: '/categories/power-bank',
  },
  {
    name: ' Data Cable',
    href: '/categories/data-cable',
  },
  {
    name: ' Earphones & Speaker',
    href: '/categories/earphones-and-speaker',
  },
  {
    name: ' Multi Funcaitonal',
    href: '/categories/multi-funcaitonal',
  },
  {
    name: ' Aux Cable',
    href: '/categories/aux-cable',
  },
  {
    name: 'Car Phone Holder',
    href: '/categories/car-phone-holder',
  },
  {
    name: 'Tempered Glass',
    href: '/categories/tempered-glass',
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null as string | null);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const router = useRouter();
  const { cartItems } = useSelector((state: any) => state.cart);
  const totalItems = cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0);

  const handleSearchClick = () => {
    router.push('/search');
  };

  return (
    <>
      {/* Theme Toggle */}
      <FloatingThemeToggle />

      <nav className="sticky top-0 z-50 dark:bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 backdrop-blur-xl border-slate-700/50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center space-x-2"
            >
              <span className="text-xl font-bold text-foreground uppercase">
                <Logo />
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              <NavLink
                href="/"
                label="Home"
              />
              <NavLink
                href="/products"
                label="Products"
              />

              {/* Categories Dropdown */}
              <DropdownMenu
                open={activeDropdown === 'categories'}
                onOpenChange={(open) => setActiveDropdown(open ? 'categories' : null)}
              >
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="flex items-center space-x-1 text-foreground hover:text-primary"
                    onMouseEnter={() => setActiveDropdown('categories')}
                  >
                    <span>Categories</span>
                    <ChevronDown
                      size={16}
                      className="transition-transform duration-300"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-56 bg-card border border-border"
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  {categoiresMenu.map((category) => (
                    <DropdownMenuItem
                      key={category.href}
                      asChild
                    >
                      <Link
                        href={category.href}
                        className="dark:hover:text-[#6cd687] hover:text-[#6cd687] cursor-pointer px-4 py-3 text-foreground  hover:bg-accent/50 transition-all duration-200 border-l-2 border-transparent  dark:hover:border-[#6cd687] "
                      >
                        {category.name}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      href="/categories"
                      className="cursor-pointer text-primary font-semibold"
                    >
                      View All Categories →
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <NavLink
                href="/about"
                label="About"
              />
              <NavLink
                href="/contact"
                label="Contact"
              />
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-3">
              {/* Search Bar - Desktop */}
              <div className="hidden md:flex items-center bg-input border border-border rounded-full px-4 py-2 hover:border-primary/50 transition-colors duration-200 focus-within:border-primary">
                <Search
                  size={18}
                  className="text-muted-foreground"
                />
                <Input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent shadow-none ml-2 outline-none text-sm border-0 text-foreground placeholder-muted-foreground w-32 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>

              {/* Cart Icon */}
              <div className="hidden md:block ml-4 mr-4">
                <Button
                  variant="ghost"
                  size="icon"
                  asChild
                  className="text-foreground hover:text-primary dark:hover:text-[#6cd687] hover:text-[#6cd687]"
                >
                  <Link
                    href="/cart"
                    className="relative inline-flex items-center"
                  >
                    <ShoppingCart size={20} />
                    {cartItems.length > 0 && (
                      <Badge className="absolute -top-2 -right-3 h-5 w-5 flex items-center justify-center rounded-full bg-red-600 text-[10px] font-semibold text-white p-2.5 leading-none">
                        {totalItems > 99 ? '99+' : totalItems}
                      </Badge>
                    )}
                  </Link>
                </Button>
              </div>

              {/* Wishlist Icon */}
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-foreground hover:text-primary  dark:hover:text-[#6cd687] hover:text-[#6cd687]"
              >
                <Link href="/wishlist">
                  <Heart size={20} />
                </Link>
              </Button>

              {/* User Login */}
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="text-foreground hover:text-primary dark:hover:text-[#6cd687] hover:text-[#6cd687]"
              >
                <Link href="/account/login">
                  <User size={20} />
                </Link>
              </Button>

              {/* Mobile Menu */}
              <Sheet
                open={isOpen}
                onOpenChange={setIsOpen}
              >
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="lg:hidden text-foreground hover:text-primary"
                  >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-full sm:w-80"
                >
                  <div className="flex flex-col space-y-4 mt-8">
                    <MobileNavLink
                      href="/"
                      label="Home"
                      onClick={() => setIsOpen(false)}
                    />
                    <MobileNavLink
                      href="/products"
                      label="Products"
                      onClick={() => setIsOpen(false)}
                    />

                    <div className="border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => setMobileCategoriesOpen((v) => !v)}
                        className="w-full flex items-center justify-between px-4 py-3"
                      >
                        <p className="text-primary font-semibold mb-0 text-sm">Categories</p>
                        <ChevronDown
                          size={18}
                          className={`${mobileCategoriesOpen ? 'rotate-180' : ''} transition-transform duration-200`}
                        />
                      </button>

                      <div
                        className={`pl-4 space-y-2 overflow-hidden transition-[max-height] duration-300 ${
                          mobileCategoriesOpen ? 'max-h-96 py-3' : 'max-h-0'
                        }`}
                      >
                        {categoiresMenu.map((category) => (
                          <MobileNavLink
                            key={category.href}
                            href={category.href}
                            label={category.name}
                            onClick={() => {
                              setIsOpen(false);
                              setMobileCategoriesOpen(false);
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-border pt-4">
                      <MobileNavLink
                        href="/about"
                        label="About Us"
                        onClick={() => setIsOpen(false)}
                      />
                      <MobileNavLink
                        href="/contact"
                        label="Contact"
                        onClick={() => setIsOpen(false)}
                      />
                    </div>

                    {/* Mobile Search */}
                    <div className="border-t border-border pt-4">
                      <div className="flex items-center bg-input border border-border rounded-lg px-3 py-2">
                        <Search
                          size={18}
                          className="text-muted-foreground"
                        />
                        <Input
                          type="text"
                          placeholder="Search..."
                          className="bg-transparent ml-2 outline-none text-sm border-0 text-foreground placeholder-muted-foreground flex-1 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
