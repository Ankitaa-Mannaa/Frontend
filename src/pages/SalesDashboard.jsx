import ContactCard from "../components/salespage/ContactCard";
import CampaignCard from "../components/salespage/CampaignCard";
import ProgressBar from "../components/salespage/SalesTopBar";
import EinsteinScoring from "../components/salespage/scoring";  

const SalesDashboard = () => {
  const contacts = [
    { name: "Miguel Braswell", role: "Administrative Assistant", status: "12 Hours Overdue", leadScore: 69 },
  ];

  return (
    <div className="bg-light w-full">
      <ProgressBar />

      {/* Sales Dashboard Content */}
      <div className=" w-full overflow-x-hidden pr-2">
        
        {/* Side by side layout for ContactCard and CampaignCard */}
        <section className="flex flex-wrap gap-1">
          {/* Contact Card Section */}
          <div className="w-auto">
            {contacts.map((contact, i) => (
              <ContactCard key={i} {...contact} />
            ))}
          </div>
          
          {/* Campaign Cards Section */}
          <div className="flex-1">
            <CampaignCard />
          </div>
        </section>

        {/* Einstein Scoring Section */}
        <section className="mt-1">
          <EinsteinScoring />
        </section>

      </div>
    </div>
  );
};

export default SalesDashboard;
