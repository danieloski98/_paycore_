"use client"

import React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {

  BanknoteIcon,
  BriefcaseBusinessIcon,
  CreditCardIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  SettingsIcon,
  ShieldCheckIcon,
  Users2Icon,
  UsersIcon,
  LogOut,
} from "lucide-react"

import type { LucideIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Sidebar as AppSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { employeeSidebarLinks, SidebarLinks } from "@/lib/constants"
import { useAtom, useSetAtom } from "jotai"
import { userTypeAtom } from "@/states/user-type-state"
import { authUserAtom, employeeAtom } from "@/states/auth-user-state"


function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [user] = useAtom(userTypeAtom)
  const setEmployee = useSetAtom(employeeAtom)
  const setAuthUser = useSetAtom(authUserAtom)

  const handleLogout = () => {
    window.localStorage.removeItem("token")
    window.localStorage.removeItem("paycore:employee")
    window.localStorage.removeItem("paycore:auth-user")
    setEmployee(null)
    setAuthUser(null)
    if (user === "EMPLOYEE") {
      router.push("/employee-login")
    } else {
      router.push("/company-login")
    }
  }

  const links = user === "USER" ? SidebarLinks : user === "EMPLOYEE" ? employeeSidebarLinks : null

  return (
    <AppSidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b px-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild size="lg" className="h-auto">
              <Link href="/admin/overview">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ShieldCheckIcon />
                </div>
                <div className="grid flex-1 text-left leading-tight">
                  <span className="truncate text-3xl font-semibold">Paycore</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {links?.map((item) => {
                const isActive =
                  item.href !== "#" &&
                  (pathname === item.href || pathname.startsWith(`${item.href}/`))

                return (
                  <SidebarMenuItem key={item.label} className="py-1">
                    <SidebarMenuButton asChild tooltip={item.label} className={cn(isActive ? "bg-black hover:bg-black/90 text-white hover:text-white" : "bg-inherit", "")}>
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton 
              onClick={handleLogout} 
              tooltip="Logout"
              className="text-red-500 hover:text-red-600 hover:bg-red-50/50 dark:hover:bg-red-950/20 cursor-pointer"
            >
              <LogOut className="size-4" />
              <span>Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </AppSidebar>
  )
}

export default Sidebar
