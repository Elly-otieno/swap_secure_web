import Header from "./Header"
import ServiceCard from "./ServiceCard"
import Footer from "./Footer";

const services = [
  { title: "My Account", description: "Manage profile", icon: "account_circle" },
  { title: "SIM Swap", description: "Replace your SIM instantly", icon: "sim_card", href: "/swap", isNew: true },
  { title: "Bundles", description: "Buy data & minutes", icon: "package_2" },
  { title: "M-PESA", description: "Send and receive money", icon: "account_balance_wallet" },
  { title: "Discover", description: "Explore services", icon: "explore" },
  { title: "Support", description: "Get help 24/7", icon: "support_agent" },
];

function Main() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 md:w-3xl">
        <div className="p-4">
          <div className="grid grid-cols-2 gap-4">

            {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}

          </div>
        </div>
      </main>
      <Footer />
      <div className="h-20" />
    </div>
  )
}

export default Main