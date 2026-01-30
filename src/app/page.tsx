"use client";

import MainLayout from "@/components/layout/main-layout";
import { useAppContext } from "@/context/app-context";
import PublicDashboard from "@/components/modules/public-dashboard";
import PrivateDashboard from "@/components/modules/private-dashboard";
import DispatcherDashboard from "@/components/modules/dispatcher-dashboard";
import ConsumerDashboard from "@/components/modules/consumer-dashboard";
import dynamic from "next/dynamic";
import LandingView from "@/components/modules/landing-view";

const StandaloneQRGenerator = dynamic(
  () => import("@/components/qr-generator/standalone-tool").then((mod) => mod.StandaloneQRGenerator),
  { ssr: false }
);

import CarteraClientes from "@/components/modules/cartera-clientes";

export default function Home() {
  const { role, isLoggedIn } = useAppContext();

  if (!isLoggedIn) {
    return <LandingView />;
  }

  const renderModule = () => {
    switch (role) {
      case "public": return <PublicDashboard />;
      case "private": return <PrivateDashboard />;
      case "dispatcher": return <DispatcherDashboard />;
      case "consumer": return <ConsumerDashboard />;
      case "qr-generator": return <StandaloneQRGenerator />;
      case "cartera-clientes": return <CarteraClientes />;
      default: return <PublicDashboard />;
    }
  };

  return (
    <MainLayout>
      {renderModule()}
    </MainLayout>
  );
}
