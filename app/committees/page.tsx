import { Metadata } from "next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import AnimatedSection from "@/components/AnimatedSection";
import { User, Users, Star, Award, Shield, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Committees",
  description:
    "IC6GST 2027 leadership, organizing, technical program, advisory, and support committees.",
};

interface Member {
  name: string;
  affiliation: string;
}

interface CommitteeRole {
  role: string;
  members: Member[];
}

const leadershipData: CommitteeRole[] = [
  {
    role: "Chief Patron",
    members: [
      { name: "Prof. S. S. Manoharan", affiliation: "Director General, PDEU" },
    ],
  },
  {
    role: "Patron",
    members: [
      {
        name: "Prof. Anirbid Sircar",
        affiliation: "Director, School of Technology, PDEU",
      },
    ],
  },
  {
    role: "General Chairs",
    members: [
      {
        name: "Dr. Mohendra Roy",
        affiliation: "Head, Department of ICT, PDEU, Gandhinagar",
      },
      {
        name: "Dr. Chirag Paunwala",
        affiliation: "Chair, IEEE Gujarat Section",
      },
    ],
  },
  {
    role: "Organizing Chairs",
    members: [
      { name: "Dr. Arpan Desai", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Ganga Prasad Pandey", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Steering Committee",
    members: [
      { name: "Dr. Bhawanisinh Desai", affiliation: "Dean R&D, PDEU, Gandhinagar" },
      { name: "Dr. Shakti Mishra", affiliation: "Dean, SoT, PDEU, Gandhinagar" },
      { name: "Dr. Pavan Gurrala", affiliation: "Associate Dean, SoT, PDEU, Gandhinagar" },
    ],
  },
];

const organizingData: CommitteeRole[] = [
  {
    role: "Organizing Secretaries",
    members: [
      { name: "Dr. Paawan Sharma", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Mahesh Kumar", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Finance Chairs",
    members: [
      { name: "Dr. Jigar Shah", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Naimish Bhatt", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Publication Chair",
    members: [
      { name: "Dr. Abhishek Kumar", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "6G Workshop and Industry Session Chair",
    members: [
      { name: "Dr. Manish Mandloi", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "6G Workshop and Industry Session Co-Chair",
    members: [
      { name: "Mr. Jayamohan Govindaraj", affiliation: "MathWorks" },
    ],
  },
  {
    role: "Industry and Exhibition Chair",
    members: [
      { name: "Dr. Nitin Rajput", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Student Activities and Student Paper Contest Chair",
    members: [
      { name: "Dr. Devlina Adhikari", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Award Chairs",
    members: [
      { name: "Dr. Gaurav Bhargava", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Shivangi Mehta", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Publicity Chairs",
    members: [
      { name: "Dr. Deepak Sahu", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Bablu Singh", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Aarti Solanki", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Local Arrangements and Registration Chairs",
    members: [
      { name: "Dr. Prashant Dwivedi", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Kirtikant Sharma", affiliation: "PDEU, Gandhinagar" },
    ],
  },
];

const tpcData: CommitteeRole[] = [
  {
    role: "TPC Chairs",
    members: [
      { name: "Dr. Kamal Garg", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Kaibalya Panda", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Jagannath Malik", affiliation: "IIT Patna" },
      { name: "Dr. Hiren Mewada", affiliation: "Prince Mohammad Bin Fahd University, Saudi Arabia" },
      { name: "Dr. Rajesh K. Ahir", affiliation: "Research Fellow, Nanyang Technical University (NTU), Singapore" },
      { name: "Dr. Amit Ved", affiliation: "IEEE Nominee" },
    ],
  },
  {
    role: "TPC Secretaries",
    members: [
      { name: "Dr. Santosh Sathapathy", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Vivek Pandit", affiliation: "PDEU, Gandhinagar" },
    ],
  },
  {
    role: "Track Chairs — T1: AI, Data Science and Signal Processing",
    members: [
      { name: "Dr. Rashmi Bhattad", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Surya Prakash Agnihotri", affiliation: "IIT Indore" },
    ],
  },
  {
    role: "Track Chairs — T2: 6G and Beyond: Networks, Wireless Systems and Antennas",
    members: [
      { name: "Dr. Pradip Barik", affiliation: "PDEU, Gandhinagar" },
      { name: "Dr. Deborsi Basu", affiliation: "Ericsson Research, India" },
      { name: "Dr. Amit Kumar", affiliation: "CNRS@CREATE, Singapore" },
    ],
  },
  {
    role: "Track Chairs — T3: Cybersecurity, Cloud and Edge Computing",
    members: [
      { name: "Dr. Deepak Sharma", affiliation: "PDEU, Gandhinagar" },
      {
        name: "Dr. Keshav Kaushik",
        affiliation:
          "Center for Cyber Security and Cryptology, Sharda University, Greater Noida",
      },
    ],
  },
  {
    role: "Track Chairs — T4: VLSI, Embedded Systems and RF Hardware",
    members: [
      { name: "Dr. Abhishek Joshi", affiliation: "PDEU, Gandhinagar" },
      {
        name: "Dr. Paritosh Peshwe",
        affiliation:
          "Head & Assistant Professor, Department of ECE, IIIT Nagpur",
      },
      {
        name: "Dr. Gaurav Sharma",
        affiliation:
          "Assistant Professor, Military College of Telecommunication Engineering (MCTE), Mhow, Ministry of Defence, Government of India",
      },
    ],
  },
  {
    role: "Track Chairs — T5: ICT for Energy, Sustainability and Society",
    members: [
      { name: "Dr. Anand Singh", affiliation: "PDEU, Gandhinagar" },
      {
        name: "Dr. Manish Kumar",
        affiliation: "Associate Professor, DAU Gandhinagar",
      },
      {
        name: "Dr. Veerapandiyan Veerasamy",
        affiliation: "Lecturer, Curtin University, Global Campus, Singapore",
      },
    ],
  },
];

const advisoryData: CommitteeRole[] = [
  {
    role: "National Advisory Committee*",
    members: [
      {
        name: "Prof. Uday Desai",
        affiliation: "Emeritus Professor, IIT Hyderabad",
      },
      {
        name: "Prof. Jamil Akhtar",
        affiliation: "Ex-Director, CSIR-CEERI Pilani",
      },
      {
        name: "Sh. Alok Kumar Singhal",
        affiliation: "SAC-ISRO, Ahmedabad",
      },
      {
        name: "Prof. Sameer S M",
        affiliation: "Professor, Dept. of Electronics & Communication Engineering, National Institute of Technology Calicut",
      },
      {
        name: "Prof. Amit Bhatt",
        affiliation: "DG, Nirma University",
      },
      {
        name: "Prof. A. Chockalingam",
        affiliation: "Professor, Dept. of Electrical Communication Engineering, IISc Bangalore",
      },
      {
        name: "Prof. K V S Hari",
        affiliation: "Director, Centre for Brain Research and Professor, Department of ECE, IISc Bangalore",
      },
      {
        name: "Mr. Nilesh Ranpura",
        affiliation: "Associate VP - ASIC, Einfochips",
      },
      {
        name: "Prof. Usha Mehta",
        affiliation: "Professor, Dept. of Electronics & Communication Engineering, Nirma University",
      },
      {
        name: "Prof. Kiran Amin",
        affiliation: "Deputy Pro Vice Chancellor, Ganpat University",
      },
      {
        name: "Prof. Manoj Singh Gaur",
        affiliation: "Director, IIT Jammu",
      },
      {
        name: "Prof. Vineet Vashista",
        affiliation: "Associate Professor, Indian Institute of Technology Gandhinagar",
      },
      {
        name: "Dr. Dhaval Patel",
        affiliation: "Associate Professor, Ahmedabad University",
      },
      {
        name: "Mr. Paul Ilanghovan",
        affiliation: "Head of Operations, Kaynes Semicon Pvt Ltd, Sanad, Gujarat",
      },
      {
        name: "Dr. Mahesh Abegaonkar",
        affiliation: "Professor, IIT Delhi",
      },
      {
        name: "Dr. Somak Bhattacharyya",
        affiliation: "Associate Professor, Indian Institute of Technology (Banaras Hindu University), Varanasi",
      },
    ],
  },
  {
    role: "International Advisory Committee*",
    members: [
      {
        name: "Prof. Heng-Tung Hsu",
        affiliation: "NYCU, Taiwan",
      },
      {
        name: "Prof. Hsi-Tseng Chou",
        affiliation: "National Taiwan Univ., Taiwan",
      },
      {
        name: "Prof. Akshya Kumar Swain",
        affiliation: "Univ. of Auckland, New Zealand",
      },
      {
        name: "Prof. Premananda Rajatheva",
        affiliation: "Univ. of Oulu, Finland",
      },
      {
        name: "Prof. Nguyen Truong Khang",
        affiliation: "Van Lang University, Vietnam",
      },
      {
        name: "Prof. Merih Palandoken",
        affiliation: "Izmir Katip Celebi University, Turkey",
      },
      {
        name: "Prof. Raj Jain",
        affiliation: "Professor of Computer Science and Engineering, Washington University in St. Louis, USA",
      },
      {
        name: "Prof. Nouredine Hadjsaid",
        affiliation: "CNRS, G2E Lab, Grenoble INP, Université Grenoble Alpes (UGA), Grenoble, France",
      },
      {
        name: "Dr. Aakash Bansal (he/him)",
        affiliation: "Assistant Professor, Loughborough University, UK",
      },
      {
        name: "Dr. C.J. Reddy",
        affiliation: "Fellow, Siemens, USA",
      },
      {
        name: "Mr. Jay Patel",
        affiliation: "RF Antenna Developer, Ericsson, USA",
      },
      {
        name: "Mr. Kashyap Jani",
        affiliation: "Senior Director of Technology, Qualcomm Inc., USA",
      },
      {
        name: "Manan Vipinchandra Patel",
        affiliation: "Principal Software Engineer, Software Chip Lead at Broadcom Corp, USA",
      },
    ],
  },
];

const supportData = [
  {
    role: "Organized by",
    organization:
      "Department of Information and Communication Technology, School of Technology",
    note: "Pandit Deendayal Energy University (PDEU), Gandhinagar",
  },
  {
    role: "Technical Co-sponsor",
    organization: "IEEE Gujarat Section and IEEE Signal Processing Society, Gujarat Chapter",
    note: "Official Technical Co-Sponsor",
  },
  {
    role: "Industry Partners / Sponsors",
    organization: "Leading 6G, Telecommunication & Cloud Partners",
    note: "To be announced as sponsorship confirmations are finalized",
  },
  {
    role: "Student Volunteers",
    organization: "IEEE PDEU Student Branch & Volunteer Teams",
    note: "Coordinated by the Local Arrangements Chair",
  },
];

function RoleCard({ role, members }: { role: string; members: Member[] }) {
  return (
    <div className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all">
      <h3 className="font-bold text-navy text-base mb-4 pb-3 border-b border-gray-100 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-teal-DEFAULT" />
        {role}
      </h3>
      <ul className="space-y-3">
        {members.map((m, i) => (
          <li key={i} className="text-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-teal-DEFAULT/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <User size={15} className="text-teal-DEFAULT" />
            </div>
            <div>
              <p className="font-semibold text-navy leading-snug">{m.name}</p>
              <p className="text-xs text-slate-light leading-snug mt-0.5">
                {m.affiliation}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CommitteesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy-dark py-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-grid opacity-40" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <Badge
              variant="outline"
              className="border-teal-accent text-teal-accent mb-4"
            >
              IC6GST 2027
            </Badge>
            <h1 className="text-5xl sm:text-6xl font-black text-white mb-6">
              <span className="gradient-text">Committees</span>
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Meet the distinguished leadership, organizing committees, technical program chairs, and advisory members shaping IC6GST 2027.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Committees */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <Tabs defaultValue="leadership" className="w-full">
              <TabsList className="flex flex-wrap h-auto gap-2 mb-8 bg-white border border-gray-200 p-2 rounded-xl shadow-sm">
                <TabsTrigger
                  value="leadership"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg"
                >
                  <Star size={16} />
                  Leadership
                </TabsTrigger>
                <TabsTrigger
                  value="organizing"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg"
                >
                  <Users size={16} />
                  Organizing
                </TabsTrigger>
                <TabsTrigger
                  value="tpc"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg"
                >
                  <BookOpen size={16} />
                  TPC
                </TabsTrigger>
                <TabsTrigger
                  value="advisory"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg"
                >
                  <Award size={16} />
                  Advisory
                </TabsTrigger>
                <TabsTrigger
                  value="support"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg"
                >
                  <Shield size={16} />
                  Support
                </TabsTrigger>
              </TabsList>

              {/* Leadership Tab */}
              <TabsContent value="leadership">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {leadershipData.map((roleGroup) => (
                    <RoleCard
                      key={roleGroup.role}
                      role={roleGroup.role}
                      members={roleGroup.members}
                    />
                  ))}
                </div>
              </TabsContent>

              {/* Organizing Tab */}
              <TabsContent value="organizing">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {organizingData.map((roleGroup) => (
                    <RoleCard
                      key={roleGroup.role}
                      role={roleGroup.role}
                      members={roleGroup.members}
                    />
                  ))}
                </div>
              </TabsContent>

              {/* TPC Tab */}
              <TabsContent value="tpc">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tpcData.map((roleGroup) => (
                    <RoleCard
                      key={roleGroup.role}
                      role={roleGroup.role}
                      members={roleGroup.members}
                    />
                  ))}
                </div>
              </TabsContent>

              {/* Advisory Tab */}
              <TabsContent value="advisory">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {advisoryData.map((roleGroup) => (
                    <RoleCard
                      key={roleGroup.role}
                      role={roleGroup.role}
                      members={roleGroup.members}
                    />
                  ))}
                </div>
                <div className="mt-6 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 italic text-center">
                  *Consent has been obtained from the experts.
                </div>
              </TabsContent>

              {/* Support Tab */}
              <TabsContent value="support">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {supportData.map((item, i) => (
                    <div
                      key={i}
                      className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-md transition-all"
                    >
                      <Badge className="bg-teal-DEFAULT text-white mb-3">
                        {item.role}
                      </Badge>
                      <h3 className="font-bold text-navy text-lg mb-2">
                        {item.organization}
                      </h3>
                      {item.note && (
                        <p className="text-sm text-slate-light">{item.note}</p>
                      )}
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
