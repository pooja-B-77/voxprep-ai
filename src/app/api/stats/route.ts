import { NextResponse } from "next/server";

export async function GET() {

  // Demo analytics for dashboard

  return NextResponse.json({
    interviews: 4,
    avgTechnical: 82,
    avgCommunication: 76,
    avgConfidence: 80,
  });

}