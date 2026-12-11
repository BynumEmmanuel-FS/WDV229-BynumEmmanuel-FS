import * as Sidebar from "#components/ui/sidebar";
import { Outlet } from "react-router";

export default function DetailsLayout() {
  return (
    <Sidebar.SidebarProvider defaultOpen>
      <DetailSidebar />
      <Outlet />
    </Sidebar.SidebarProvider>
  );
}

function DetailSidebar() {
  return (
    <div className="flex flex-col w-75 h-full bg-slate-200">
      <Sidebar.SidebarContent>
        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Garage Vehicles</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarMenu className="pl-2">
            <Sidebar.SidebarMenuItem className="cursor-pointera">
              2026 Subaru WRX
            </Sidebar.SidebarMenuItem>
          </Sidebar.SidebarMenu>
        </Sidebar.SidebarGroup>
        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Details</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu className="pl-2">
              <Sidebar.SidebarMenuItem>
                Vehicle Specifications
              </Sidebar.SidebarMenuItem>
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>
      </Sidebar.SidebarContent>
    </div>
  );
}
