export const AIRPORTS = {
  origins: [
    { code: "DEL", name: "Delhi", city: "New Delhi" },
    { code: "BOM", name: "Mumbai", city: "Mumbai" },
    { code: "BLR", name: "Bangalore", city: "Bangalore" },
    { code: "HYD", name: "Hyderabad", city: "Hyderabad" },
    { code: "CCU", name: "Kolkata", city: "Kolkata" },
    { code: "MAA", name: "Chennai", city: "Chennai" },
    { code: "AMD", name: "Ahmedabad", city: "Ahmedabad" },
    { code: "PNQ", name: "Pune", city: "Pune" },
    { code: "COK", name: "Kochi", city: "Kochi" },
    { code: "TRV", name: "Trivandrum", city: "Thiruvananthapuram" },
  ],
  destinations: [
    { code: "GOI", name: "Goa", city: "Goa" },
    { code: "JAI", name: "Jaipur", city: "Jaipur" },
    { code: "LKO", name: "Lucknow", city: "Lucknow" },
    { code: "COK", name: "Kochi", city: "Kochi" },
    { code: "TRV", name: "Trivandrum", city: "Thiruvananthapuram" },
    { code: "IXM", name: "Madurai", city: "Madurai" },
    { code: "VNS", name: "Varanasi", city: "Varanasi" },
    { code: "RPR", name: "Raipur", city: "Raipur" },
    { code: "BLR", name: "Bangalore", city: "Bangalore" },
    { code: "HYD", name: "Hyderabad", city: "Hyderabad" },
    { code: "CCU", name: "Kolkata", city: "Kolkata" },
    { code: "MAA", name: "Chennai", city: "Chennai" },
    { code: "SXR", name: "Srinagar", city: "Srinagar" },
    { code: "LEH", name: "Leh", city: "Leh" },
    { code: "IXJ", name: "Jammu", city: "Jammu" },
  ]
};

export function getAirportByCode(code: string) {
  const allAirports = [...AIRPORTS.origins, ...AIRPORTS.destinations];
  return allAirports.find(airport => airport.code === code);
}

export function getAllAirports() {
  const allAirports = [...AIRPORTS.origins, ...AIRPORTS.destinations];
  // Remove duplicates based on code
  const uniqueAirports = allAirports.filter((airport, index, self) => 
    index === self.findIndex(a => a.code === airport.code)
  );
  return uniqueAirports.sort((a, b) => a.city.localeCompare(b.city));
}
