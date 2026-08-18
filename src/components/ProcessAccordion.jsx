import React, { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';

const steps = [
  {
    id: '01',
    title: 'Consultation',
    description: 'During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.'
  },
  {
    id: '02',
    title: 'Research and Strategy Development',
    description: 'We conduct thorough market research, analyze competitors, and define a clear strategic roadmap tailored to achieve your specific business goals.'
  },
  {
    id: '03',
    title: 'Implementation',
    description: 'Our team executes the approved strategy, setting up campaigns, creating content, and deploying the necessary tools and assets.'
  },
  {
    id: '04',
    title: 'Monitoring and Optimization',
    description: 'We continuously track performance metrics, test variations, and optimize elements to ensure maximum efficiency and return on investment.'
  },
  {
    id: '05',
    title: 'Reporting and Communication',
    description: 'You receive regular, transparent updates and detailed reports highlighting key performance indicators, insights, and next steps.'
  },
  {
    id: '06',
    title: 'Continual Improvement',
    description: 'We adapt to market changes and feedback, refining long-term strategies to sustain growth and uncover new opportunities.'
  }
];

export default function ProcessAccordion() {
  const [expanded, setExpanded] = useState('01');

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <div className="w-full container mx-auto p-6 min-h-screen flex flex-col gap-5 justify-center">
      {steps.map((step) => {
        const isCurrentExpanded = expanded === step.id;

        return (
          <Accordion
            key={step.id}
            expanded={isCurrentExpanded}
            onChange={handleChange(step.id)}
            disableGutters
            elevation={0}
            square={false}
            className="border border-black rounded-[30px] overflow-hidden transition-all duration-300 before:hidden"
            sx={{
              backgroundColor: isCurrentExpanded ? '#B9FF66' : '#F3F3F3',
              borderRadius: '30px !important',
              '&:not(:last-child)': { marginBottom: '0px' },
              paddingX : '10px',
              paddingY : '20px'
            }}
          >
            <AccordionSummary
              aria-controls={`panel-${step.id}-content`}
              id={`panel-${step.id}-header`}
              className="px-8 py-4 sm:px-12 sm:py-6"
              sx={{ padding: '0px' }}
            >
              <div className="w-full flex items-center justify-between pointer-events-none">
                <div className="flex items-center gap-4 sm:gap-6 text-black">
                  <span className="text-3xl sm:text-5xl font-bold">{step.id}</span>
                  <span className="text-lg sm:text-2xl font-medium">{step.title}</span>
                </div>
                
                <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center border border-black bg-[#F3F3F3] rounded-full text-black text-2xl font-light">
                  {isCurrentExpanded ? '−' : '+'}
                </div>
              </div>
            </AccordionSummary>

            <AccordionDetails className="px-8 pb-8 sm:px-12 sm:pb-12 pt-0">
              <div className="w-full h-[1px] bg-black opacity-20 mb-6" />
              <p className="text-black text-sm sm:text-base leading-relaxed max-w-4xl">
                {step.description}
              </p>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </div>
  );
}
