import React from 'react';
import picture from "../assets/Picture.png"
import picture5 from "../assets/Picture (1).png"
import picture1 from "../assets/Picture (2).png"
import picture2 from "../assets/Picture (3).png"
import picture3 from "../assets/Picture (4).png"
import picture4 from "../assets/Picture (5).png"

const team = [
  {
    name: 'John Smith',
    role: 'CEO and Founder',
    experience: '10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy',
    image: picture
  },
  {
    name: 'Jane Doe',
    role: 'Director of Operations',
    experience: '7+ years of experience in project management and team leadership. Strong organizational and communication skills',
    image: picture1
  },
  {
    name: 'Michael Brown',
    role: 'Senior SEO Specialist',
    experience: '5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization',
    image: picture2
  },
  {
    name: 'Emily Johnson',
    role: 'PPC Manager',
    experience: '3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis',
    image: picture3
  },
  {
    name: 'Brian Williams',
    role: 'Social Media Specialist',
    experience: '4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement',
    image: picture4
  },
  {
    name: 'Sarah Kim',
    role: 'Content Creator',
    experience: '2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries',
    image: picture5
  }
];

export default function TeamGrid() {
  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {team.map((member, index) => (
          <div
            key={index}
            className="border border-black bg-white rounded-[45px] p-9 shadow-[0_5px_0_0_rgba(0,0,0,1)] flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start border-b border-black pb-7 mb-7 relative">
                <div className="flex items-end gap-5">
                  <div className="relative w-24 h-24 ">
                    <div className="absolute inset-0  clip-star scale-110">
                      <div className="absolute" />
                    </div>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full rounded-full relative z-10 grayscale"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black leading-tight">{member.name}</h3>
                    <p className="text-sm text-black opacity-80 mt-1">{member.role}</p>
                  </div>
                </div>

                <a
                  href="#"
                  className="absolute top-0 right-0 w-8 h-8 bg-black rounded-full flex items-center justify-center text-[#B9FF66] text-xs font-bold hover:opacity-80 transition-opacity"
                >
                  in
                </a>
              </div>

              <p className="text-black text-base leading-normal">
                {member.experience}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
