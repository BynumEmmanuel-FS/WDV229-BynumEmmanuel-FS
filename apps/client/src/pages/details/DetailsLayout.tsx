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
    <Sidebar.Sidebar>
      <Sidebar.SidebarContent>
        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Garage Vehicles</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarMenu>
            <Sidebar.SidebarMenuItem>2026 Subaru WRX</Sidebar.SidebarMenuItem>
          </Sidebar.SidebarMenu>
        </Sidebar.SidebarGroup>
        <Sidebar.SidebarGroup>
          <Sidebar.SidebarGroupLabel>Details</Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu>
              <Sidebar.SidebarMenuItem>
                Vehicle Specifications
              </Sidebar.SidebarMenuItem>
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>
      </Sidebar.SidebarContent>
    </Sidebar.Sidebar>
  );
}
