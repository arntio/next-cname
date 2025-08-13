import { NextRequest, NextResponse } from 'next/server'

interface ClientInfo {
  title: string
  cards: Array<{
    id: string
    title: string
    description: string
    status: 'online' | 'offline' | 'maintenance'
  }>
}

// Mock client data - in a real app, this would come from a database
const clientData: Record<string, ClientInfo> = {
  'status.localhost': {
    title: 'Status Dashboard',
    cards: [
      {
        id: '1',
        title: 'Web Server',
        description: 'Main web application server',
        status: 'online'
      },
      {
        id: '2',
        title: 'Database',
        description: 'Primary database server',
        status: 'online'
      },
      {
        id: '3',
        title: 'Cache Server',
        description: 'Redis cache server',
        status: 'maintenance'
      }
    ]
  },
  'snake.localhost': {
    title: 'Snake Status',
    cards: [
      {
        id: '1',
        title: 'CPU Usage',
        description: 'Current CPU utilization',
        status: 'online'
      },
      {
        id: '2',
        title: 'Memory Usage',
        description: 'Current memory utilization',
        status: 'online'
      },
      {
        id: '3',
        title: 'Disk Space',
        description: 'Available disk space',
        status: 'offline'
      }
    ]
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: { subdomain: string } }
) {
  const { subdomain } = params
  
  const decodedSubdomain = decodeURIComponent(subdomain)

  if (clientData[decodedSubdomain]) {
    return NextResponse.json(clientData[decodedSubdomain])
  }

  return NextResponse.json({
    title: 'Unknown Client',
    cards: [
      {
        id: '1',
        title: 'No Data Available',
        description: 'This client has not been configured',
        status: 'offline'
      }
    ]
  })
}
