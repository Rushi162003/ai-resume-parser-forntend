"use client"

import React from 'react'
import { SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/ui/sidebar";
import { Calendar, Search, Home, Inbox, Settings, Briefcase } from 'lucide-react';
import SidebarLogo from '../../public/next.svg';
import Image from 'next/image';
import { Pages } from '@/common/enum';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Sidebar = () => {
    const pathname = usePathname();
    console.log(pathname);
    // Menu items.
    const items = [
        {
            title: "Home",
            url: Pages.HOME,
            icon: Home,
        },
        {
            title: "Inbox",
            url: "#",
            icon: Inbox,
        },
        {
            title: "Calendar",
            url: "#",
            icon: Calendar,
        },
        {
            title: "Jobs Posting",
            url: Pages.JOBS_POSTING,
            icon: Briefcase,
        },
        {
            title: "Search",
            url: "#",
            icon: Search,
        },
        {
            title: "Settings",
            url: "#",
            icon: Settings,
        },
    ]
    return (
        <SidebarProvider >
            <SidebarContent className='flex flex-col gap-4 pt-2 p-4'>
                <SidebarHeader>
                    <Image src={SidebarLogo} alt="Sidebar Logo" width={120} height={120} />
                </SidebarHeader>
                <SidebarGroup className='flex flex-col gap-2'>
                    <SidebarGroupLabel className='text-sm text-[#507b8a] pl-4'>Main Menu</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu className='flex flex-col gap-2'>
                            {items.map((item) => (
                                <SidebarMenuItem className=' hover:bg-[#36828b] hover:text-white rounded-full w-full' key={item.title}>
                                    <SidebarMenuButton className={`${item.url === pathname && 'bg-[#36828b]'} active:bg-[#36828b] active:text-white text-base text-[hsl(0,0%,95%)] hover:bg-[#36828b] hover:text-white rounded-full px-4`} asChild>
                                        <Link href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
        </SidebarProvider>
    )
}

export default Sidebar