import type { Ticket, TicketType, TicketComplexity } from '../types/game';

const ticketTemplates: Record<TicketType, { titles: string[], descriptions: string[] }> = {
  maintenance: {
    titles: [
      'AC Unit Not Working',
      'Leaky Faucet in Unit 204',
      'Broken Window in Lobby',
      'Elevator Making Noise',
      'Pool Filter Needs Replacement'
    ],
    descriptions: [
      'Resident reports AC not cooling properly',
      'Water dripping from kitchen faucet',
      'Lobby window cracked, needs immediate attention',
      'Elevator making grinding sounds on floors 3-5',
      'Pool water turning green, filter replacement needed'
    ]
  },
  leasing: {
    titles: [
      'New Lease Application',
      'Lease Renewal Request',
      'Tour Scheduling Request',
      'Move-In Inspection',
      'Pet Policy Question'
    ],
    descriptions: [
      'New applicant needs credit and background check',
      'Current tenant wants to renew for another year',
      'Prospect wants to schedule tour for this weekend',
      'New tenant moving in, inspection required',
      'Tenant asking about pet deposit and monthly fees'
    ]
  },
  vendor: {
    titles: [
      'Landscaping Invoice Review',
      'HVAC Contractor Bid',
      'Pest Control Scheduling',
      'Painting Contract Approval',
      'Security System Upgrade Quote'
    ],
    descriptions: [
      'Monthly landscaping invoice needs approval',
      'Three bids for HVAC replacement, need to compare',
      'Schedule quarterly pest control treatment',
      'Approve contract for exterior building painting',
      'Review quote for upgraded security cameras'
    ]
  },
  resident: {
    titles: [
      'Noise Complaint',
      'Parking Violation',
      'Package Delivery Issue',
      'Guest Parking Request',
      'Community Event Question'
    ],
    descriptions: [
      'Resident complaining about loud music from upstairs',
      'Car parked in wrong spot, needs to be towed',
      'Package marked delivered but resident never received',
      'Tenant needs guest parking pass for weekend',
      'Question about upcoming community BBQ event'
    ]
  },
  accounting: {
    titles: [
      'Late Rent Payment',
      'Utility Bill Reconciliation',
      'Security Deposit Return',
      'Budget Report Due',
      'Vendor Payment Processing'
    ],
    descriptions: [
      'Tenant rent payment is 5 days late, send notice',
      'Reconcile water and electric bills for last month',
      'Process security deposit return for moved-out tenant',
      'Monthly budget vs actual report due to ownership',
      'Process payments for 3 vendor invoices'
    ]
  },
  inspection: {
    titles: [
      'Annual Fire Safety Inspection',
      'Move-Out Inspection',
      'Routine Unit Inspection',
      'Pool Area Compliance Check',
      'Elevator Certification'
    ],
    descriptions: [
      'Fire marshal inspection scheduled for next week',
      'Tenant moved out, inspect for damages',
      'Quarterly inspection of 10 units',
      'Pool area needs safety compliance verification',
      'Annual elevator certification inspection required'
    ]
  }
};

export function generateTicket(gameTime: number, houseId?: number): Ticket {
  const types: TicketType[] = ['maintenance', 'leasing', 'vendor', 'resident', 'accounting', 'inspection'];
  const type = types[Math.floor(Math.random() * types.length)];

  // Physical tasks require going to a house
  const physicalTypes: TicketType[] = ['maintenance', 'inspection'];
  const requiresPhysical = physicalTypes.includes(type);

  const templates = ticketTemplates[type];
  const titleIndex = Math.floor(Math.random() * templates.titles.length);

  // Determine complexity based on weighted random
  const complexityRoll = Math.random();
  let complexity: TicketComplexity;
  if (complexityRoll < 0.5) {
    complexity = 'simple';
  } else if (complexityRoll < 0.85) {
    complexity = 'medium';
  } else {
    complexity = 'complex';
  }

  const urgency = Math.floor(Math.random() * 5) + 1;

  // Costs based on complexity
  const costMultipliers = {
    simple: { human: 50, ai: 10, time: 15, satisfaction: 5 },
    medium: { human: 150, ai: 30, time: 30, satisfaction: 15 },
    complex: { human: 300, ai: 60, time: 60, satisfaction: 30 }
  };

  const multiplier = costMultipliers[complexity];

  return {
    id: `ticket-${Date.now()}-${Math.random()}`,
    type,
    title: templates.titles[titleIndex],
    description: templates.descriptions[titleIndex],
    complexity,
    urgency,
    satisfactionImpact: multiplier.satisfaction * urgency,
    budgetCost: multiplier.human,
    aiCost: multiplier.ai,
    timeToComplete: multiplier.time,
    requiresReview: complexity === 'complex' && Math.random() > 0.5,
    createdAt: gameTime,
    requiresPhysical,
    houseId: requiresPhysical ? houseId : undefined
  };
}
