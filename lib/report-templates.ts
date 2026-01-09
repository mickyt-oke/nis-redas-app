export interface ReportTemplate {
  id: string
  name: string
  description: string
  category: 'monthly' | 'quarterly' | 'annual' | 'incident' | 'performance'
  data: Record<string, any>
  createdAt: string
  isDefault: boolean
}

export const reportTemplates: ReportTemplate[] = [
  {
    id: 'monthly-operations',
    name: 'Monthly Operations Report',
    description: 'Standard monthly report covering all directorate operations',
    category: 'monthly',
    isDefault: true,
    createdAt: '2024-01-01',
    data: {
      visas: {
        totalApplications: '450',
        approvedVisas: '380',
        rejectedVisas: '70',
        visaType: 'business',
        notes: 'Increased business visa applications due to trade season'
      },
      passports: {
        totalApplications: '1200',
        issuedPassports: '1050',
        renewedPassports: '150',
        passportType: 'standard',
        notes: 'Standard processing times maintained across all passport types'
      },
      'border-management': {
        entries: '15000',
        exits: '14800',
        interceptions: '25',
        borderPost: 'murtala-muhammed',
        notes: 'Peak travel season with increased passenger volume'
      },
      migration: {
        migrantsRegistered: '120',
        deportations: '8',
        repatriations: '15',
        notes: 'Voluntary repatriation program showing positive results'
      },
      investigation: {
        casesOpened: '12',
        casesClosed: '8',
        arrestsMade: '5',
        notes: 'Focus on document fraud cases this month'
      },
      ict: {
        systemsOnline: '98',
        ticketsResolved: '45',
        cyberIncidents: '2',
        notes: 'System uptime maintained above target threshold'
      },
      works: {
        projectsInitiated: '3',
        projectsCompleted: '2',
        maintenanceTickets: '18',
        notes: 'Infrastructure upgrade projects on schedule'
      },
      'human-resources': {
        staffRecruited: '8',
        trainingsConducted: '4',
        disciplinaryCases: '1',
        notes: 'New staff orientation program completed successfully'
      },
      finance: {
        revenueGenerated: '45000000',
        expenditure: '38000000',
        budgetUtilization: '84',
        notes: 'Revenue targets exceeded by 12% this month'
      },
      prs: {
        publicEnquiries: '230',
        mediaMentions: '15',
        campaignsLaunched: '2',
        notes: 'Public awareness campaign on new visa requirements launched'
      }
    }
  },
  {
    id: 'quarterly-performance',
    name: 'Quarterly Performance Review',
    description: 'Comprehensive quarterly performance analysis',
    category: 'quarterly',
    isDefault: true,
    createdAt: '2024-01-01',
    data: {
      visas: {
        totalApplications: '1350',
        approvedVisas: '1140',
        rejectedVisas: '210',
        visaType: 'tourist',
        notes: 'Q1 shows 15% increase in tourist visa applications compared to previous quarter'
      },
      passports: {
        totalApplications: '3600',
        issuedPassports: '3150',
        renewedPassports: '450',
        passportType: 'standard',
        notes: 'Passport processing efficiency improved by 8% this quarter'
      },
      'border-management': {
        entries: '45000',
        exits: '44200',
        interceptions: '75',
        borderPost: 'nnamdi-azikiwe',
        notes: 'Enhanced security measures implemented across all major entry points'
      },
      migration: {
        migrantsRegistered: '360',
        deportations: '24',
        repatriations: '45',
        notes: 'Quarterly migration trends show stabilization in irregular migration'
      },
      investigation: {
        casesOpened: '36',
        casesClosed: '28',
        arrestsMade: '18',
        notes: 'Major human trafficking ring disrupted this quarter'
      },
      ict: {
        systemsOnline: '97',
        ticketsResolved: '135',
        cyberIncidents: '6',
        notes: 'System modernization project Phase 1 completed'
      },
      works: {
        projectsInitiated: '9',
        projectsCompleted: '7',
        maintenanceTickets: '54',
        notes: 'Major infrastructure projects delivered on time and within budget'
      },
      'human-resources': {
        staffRecruited: '24',
        trainingsConducted: '12',
        disciplinaryCases: '3',
        notes: 'Comprehensive training program rolled out to all new recruits'
      },
      finance: {
        revenueGenerated: '135000000',
        expenditure: '114000000',
        budgetUtilization: '85',
        notes: 'Strong financial performance with 18% revenue growth year-over-year'
      },
      prs: {
        publicEnquiries: '690',
        mediaMentions: '45',
        campaignsLaunched: '6',
        notes: 'Digital transformation awareness campaign reached 2M+ citizens'
      }
    }
  },
  {
    id: 'incident-response',
    name: 'Security Incident Report',
    description: 'Template for reporting security incidents and responses',
    category: 'incident',
    isDefault: false,
    createdAt: '2024-01-01',
    data: {
      'border-management': {
        entries: '0',
        exits: '0',
        interceptions: '1',
        borderPost: 'idi-iroko',
        notes: 'Security incident at border post - immediate response protocols activated'
      },
      investigation: {
        casesOpened: '1',
        casesClosed: '0',
        arrestsMade: '2',
        notes: 'Active investigation ongoing - suspects in custody pending further inquiry'
      },
      ict: {
        systemsOnline: '95',
        ticketsResolved: '0',
        cyberIncidents: '1',
        notes: 'Cybersecurity incident detected and contained - systems restored to full capacity'
      },
      prs: {
        publicEnquiries: '50',
        mediaMentions: '8',
        campaignsLaunched: '0',
        notes: 'Public communication strategy activated - media briefing scheduled'
      }
    }
  },
  {
    id: 'annual-summary',
    name: 'Annual Summary Report',
    description: 'Comprehensive annual performance and statistics report',
    category: 'annual',
    isDefault: true,
    createdAt: '2024-01-01',
    data: {
      visas: {
        totalApplications: '5400',
        approvedVisas: '4560',
        rejectedVisas: '840',
        visaType: 'business',
        notes: 'Annual visa processing shows 22% growth with improved approval rates'
      },
      passports: {
        totalApplications: '14400',
        issuedPassports: '12600',
        renewedPassports: '1800',
        passportType: 'standard',
        notes: 'Record year for passport issuance with 95% customer satisfaction rating'
      },
      'border-management': {
        entries: '180000',
        exits: '176800',
        interceptions: '300',
        borderPost: 'murtala-muhammed',
        notes: 'Enhanced border security measures resulted in 40% increase in interceptions'
      },
      migration: {
        migrantsRegistered: '1440',
        deportations: '96',
        repatriations: '180',
        notes: 'Comprehensive migration management strategy showing positive outcomes'
      },
      investigation: {
        casesOpened: '144',
        casesClosed: '128',
        arrestsMade: '85',
        notes: 'Successful year with 89% case closure rate and major criminal networks disrupted'
      },
      ict: {
        systemsOnline: '98',
        ticketsResolved: '540',
        cyberIncidents: '24',
        notes: 'Digital transformation initiative completed with 99.2% system availability'
      },
      works: {
        projectsInitiated: '36',
        projectsCompleted: '32',
        maintenanceTickets: '216',
        notes: 'Major infrastructure modernization program delivered successfully'
      },
      'human-resources': {
        staffRecruited: '96',
        trainingsConducted: '48',
        disciplinaryCases: '12',
        notes: 'Workforce expansion and development program exceeded all targets'
      },
      finance: {
        revenueGenerated: '540000000',
        expenditure: '456000000',
        budgetUtilization: '84',
        notes: 'Exceptional financial performance with 25% revenue growth and cost optimization'
      },
      prs: {
        publicEnquiries: '2760',
        mediaMentions: '180',
        campaignsLaunched: '24',
        notes: 'Comprehensive public engagement strategy enhanced NIS visibility and trust'
      }
    }
  },
  {
    id: 'performance-review',
    name: 'Staff Performance Review',
    description: 'Template for individual and team performance assessments',
    category: 'performance',
    isDefault: false,
    createdAt: '2024-01-01',
    data: {
      'human-resources': {
        staffRecruited: '0',
        trainingsConducted: '8',
        disciplinaryCases: '0',
        notes: 'Performance review cycle completed - 92% of staff exceeded expectations'
      },
      ict: {
        systemsOnline: '99',
        ticketsResolved: '25',
        cyberIncidents: '0',
        notes: 'IT team performance exceptional - zero critical incidents this period'
      },
      finance: {
        revenueGenerated: '0',
        expenditure: '0',
        budgetUtilization: '78',
        notes: 'Financial management team maintained excellent budget discipline'
      }
    }
  },
  {
    id: 'emergency-response',
    name: 'Emergency Response Report',
    description: 'Template for emergency situations and crisis management',
    category: 'incident',
    isDefault: false,
    createdAt: '2024-01-01',
    data: {
      'border-management': {
        entries: '0',
        exits: '0',
        interceptions: '0',
        borderPost: 'seaport-lagos',
        notes: 'Emergency protocols activated - all non-essential operations suspended'
      },
      investigation: {
        casesOpened: '0',
        casesClosed: '0',
        arrestsMade: '0',
        notes: 'Emergency response team deployed - situation assessment in progress'
      },
      ict: {
        systemsOnline: '85',
        ticketsResolved: '0',
        cyberIncidents: '0',
        notes: 'Emergency communication systems operational - backup systems activated'
      },
      'human-resources': {
        staffRecruited: '0',
        trainingsConducted: '0',
        disciplinaryCases: '0',
        notes: 'Emergency staffing protocols in effect - all personnel accounted for'
      },
      prs: {
        publicEnquiries: '200',
        mediaMentions: '25',
        campaignsLaunched: '0',
        notes: 'Crisis communication plan activated - regular public updates being issued'
      }
    }
  }
]

export const getTemplatesByCategory = (category: ReportTemplate['category']) => {
  return reportTemplates.filter(template => template.category === category)
}

export const getDefaultTemplates = () => {
  return reportTemplates.filter(template => template.isDefault)
}

export const getTemplateById = (id: string) => {
  return reportTemplates.find(template => template.id === id)
}
