// Each question and answer renders both in the page and in FAQPage.
export const services = {
  'corporate-car-rental': {
    heading: 'Corporate car rental in Ahmedabad',
    title: 'Corporate Car Rental in Ahmedabad | Office Cabs | RDB Travels',
    desc: 'Arrange cars with drivers for client meetings, hotel guests and airport transfers in Ahmedabad. Compare a day booking with monthly corporate cab services.',
    lead: 'RDB Travels arranges cars with drivers for regular office trips in Ahmedabad and meetings in Gandhinagar or GIFT City. Send our Nikol team a typical week’s schedule to compare daily bookings with monthly hire.',
    photo: 'sedan-dzire', vehicles: ['sedan','innova','t17','b32'],
    guide: 'Which booking fits your workday?',
    notes: [
      ['A car for a client visit','For a pickup at Ahmedabad airport, a meeting in GIFT City and a return flight, send both flight times and the office entrance. Add the expected meeting length so we can price the wait.'],
      ['Monthly car rental with a driver','If you need a car for 22 working days, multiply the full cost of one day by 22. Compare that with the monthly price after adding any charges for hours and kilometres beyond the allowance.','monthly'],
      ['Employee transport services for shift teams','Group employees by pickup point and shift. If the car only needs to do two runs, ask for separate morning and evening prices before paying for the hours in between. If 30 colleagues leave one office, compare one 32-seat mini bus with two 17-seat Tempo Travellers. Two vehicles can collect separate groups without a detour.']
    ],
    sections: [
      {
        id:'hotel-transfers', heading:'Hotel transfers for guests arriving in Ahmedabad',
        intro:'Reception can arrange a pickup on the guest’s behalf. If two families arrive on different flights, send a separate line for each arrival so we can compare a shared pickup with two cars.',
        items:[
          ['Flight and meeting point','Send the arrival date, flight number and terminal. Confirm the name to display on the pickup board and who will share the driver’s number with the guest.'],
          ['Bags and hotel access','Confirm how many people and large suitcases are travelling. For a group, send the entrance a Tempo Traveller or bus can use.'],
          ['Guest or hotel payment','If reception will pay, tell us who can authorise a detour or a longer stop. Give the guest the meeting point and confirm who will pay for airport parking.']
        ],
        action:'Request a hotel pickup', request:'Hi RDB Travels, I’m arranging a hotel pickup. Please quote for an airport transfer.\nArrival date and flight: \nTerminal and name board text: \nHotel and entrance: \nPassengers and bags: \nPayment by hotel or guest: \nPlease confirm the pickup point and when we can share the driver’s details with our guest.'
      },
      {
        id:'vendors', heading:'How to compare cab vendors',
        intro:'Ask each taxi vendor to quote the same shift, from the first pickup to the last drop. A lower monthly fee can cost more if the driver regularly waits after the last meeting.',
        items:[
          ['Price the same schedule','For example, 22 working days at 60 km a day comes to 1,320 km. If a package includes 1,200 km, compare the charge for the extra 120 km before choosing.'],
          ['Questions for your top two cab vendors','Ask when the clock starts, how extra hours are rounded and what happens if the assigned car is unavailable. Confirm which driver and vehicle documents your office requires.'],
          ['Settle the billing details','Ask for a sample trip record with start and finish times, kilometres and the name of the person who approved overtime. Send us your purchase order and GST invoice requirements so we can confirm the billing arrangement.']
        ],
        action:'Request a monthly quote', request:'Hi RDB Travels, please quote for corporate car rental in Ahmedabad.\nWorking days per month: \nShift times and pickup points: \nOffice address and daily kilometres: \nPassenger count per shift: \nBilling requirements: \nPlease compare separate runs with monthly hire. Include driver and fuel costs, overtime rules and the plan for a replacement car.'
      }
    ],
    faq: [
      ['Can I book regular office pickups between Ahmedabad and GIFT City?','Yes. Send the pickup areas, office gate and arrival deadline for each shift. For example, if staff start at 9 am and leave at 6 pm, tell us whether anyone needs the car during the day. That changes what we quote.'],
      ['How should we handle a shift that finishes after midnight?','For a Friday shift ending at 1 am on Saturday, put both dates on the schedule. Ask whether time after midnight counts as a new duty or overtime and whether a night charge applies. Agree on who can approve extra time.'],
      ['What is a corporate taxi service?','A company arranges a car and driver for employees or visitors. The office can set pickup times and destinations in advance and agree on payment and invoicing before the journey.'],
      ['What are the best corporate car rental options for a small team?','For a single visitor, start with a sedan. For colleagues with suitcases, ask about the available seating and luggage space in an Innova. If the group travels on a regular schedule, ask for a monthly price alongside the daily rate.'],
      ['How much does monthly car rental in Ahmedabad cost?','The price depends on the car, working days, duty hours and distance. Send a typical week and any weekend requirements. We can then check availability and quote for the month.'],
      ['Can we ask for the same driver every day?','Yes. Tell us why continuity matters and which days you need covered. Confirm the proposed driver and arrangements for leave or a vehicle change before agreeing to a monthly booking.'],
      ['Can you provide corporate cab services for occasional visits?','Yes. Send the meeting date, first pickup and last drop. If the guest needs the car between appointments, include the time they expect to finish.'],
      ['Can a hotel use RDB Travels as a car rental vendor?','A hotel can request individual guest transfers or discuss recurring bookings. Send the usual routes, number of trips and billing requirements. We’ll confirm availability and terms for your property.'],
      ['Can a guest change the route after reception books the car?','Agree in advance on who approves changes. If a guest adds a visit, the driver or booking contact can check the extra time and cost with that person.'],
      ['What do “premium” and “elite” mean on a car rental quote?','Those labels vary by provider. Ask for the exact model, seating layout and a recent vehicle photo. If your guest prefers individual seats in the middle row, mention that when checking Innova Crysta availability.'],
      ['Can we get a single monthly invoice for staff trips?','Tell us which trips belong on one invoice and whether your accounts team needs a separate total for each department. We’ll confirm what we can provide before you book.'],
      ['Do you offer employee transportation services in Ahmedabad for different shifts?','Send us the pickup areas, headcount and reporting time for each shift. We’ll check vehicle and driver availability for those hours and tell you which runs we can cover.']
    ]
  },
  'car-rental': {
    heading: 'Car rental in Ahmedabad with a driver',
    title: 'Car Rental in Ahmedabad with Driver | RDB Travels',
    desc: 'Hire a sedan, Ertiga or Innova with a driver in Ahmedabad. Compare seats and luggage space for local visits, day trips and outstation journeys.',
    lead: 'Hire a car with a driver for a single drop or a full day. For meetings in Gandhinagar, tell us your first pickup in Ahmedabad, the offices you’ll visit and when you need to be back.',
    photo: 'suv-innova', vehicles: ['sedan','ertiga','innova'],
    guide: 'Car hire in Ahmedabad by the trip or by the day',
    notes: [
      ['One address to another','If you’re going from Satellite to a hotel in Gandhinagar, send both addresses. Mention any pickup on the way.'],
      ['Several appointments','If you need a driver to wait outside each office, send the first appointment time and the last drop. Compare the hours and kilometres included in each option.'],
      ['A longer journey','For a trip outside Ahmedabad, mention where you’ll stay overnight and whether you need the car the next morning.']
    ],
    sections: [
      {
        id:'day-hire', heading:'A full day with a driver in Ahmedabad',
        intro:'Suppose you leave your hotel at 9 am, visit two offices in GIFT City and reach Ahmedabad airport at 6 pm. That’s a nine-hour booking from pickup to drop, including meeting time.',
        items:[
          ['Compare the hours and kilometres','If a quote covers eight hours and 80 km, allow for one extra hour even if you only drive 65 km. Ask when the clock starts and how the driver records the distance.'],
          ['Check the Gandhinagar leg','Give us both office addresses. Ask whether the quoted area includes Gandhinagar and whether parking or tolls cost extra.'],
          ['Decide whether the car should wait','If you have one long meeting, ask for the cost of two separate drops as well. For several short visits, keeping the car with you can save time between stops.']
        ],
        action:'Ask for a day rate', request:'Hi RDB Travels, please quote for a car with a driver for the day.\nDate and pickup address: \nStart and finish times: \nStops and final drop: \nPeople and bags: \nPlease include the hours and kilometres covered, rates for extra use, and any separate charges.'
      },
      {
        id:'premium-car-rental', heading:'Premium car rental for family and business trips',
        intro:'If you’re booking a car for someone else, start with how they’ll use it. A visitor with one cabin bag has different needs from six relatives travelling with wedding clothes.',
        items:[
          ['Innova Crysta with a driver','Ask about individual middle-row seats, the number of suitcases that will fit and the exact model available. Confirm the layout before you reserve the car.'],
          ['A client arriving at Ahmedabad airport','Ask for the exact model and a recent photo before confirming. Share the flight number and the name the driver should display at arrivals. If the guest goes straight to a meeting, include the return pickup time.']
        ],
        action:'Check Innova availability', request:'Hi RDB Travels, is an Innova Crysta with a driver available for my trip? Please confirm the seat layout and fare.'
      },
      {
        id:'wedding-transport', heading:'Wedding car rental in Ahmedabad',
        intro:'The couple can keep one car while a separate Tempo Traveller or bus takes guests from the hotel to the venue. Send both schedules in one enquiry so we can check the vehicles together.',
        items:[
          ['The couple’s car','Include the photographer’s stops and the time the car should reach the venue. If you want flowers on the car, ask what the driver can accommodate and who will arrange them.'],
          ['The guest pickup','For 30 guests at one hotel, check whether a 32-seat mini bus can reach the entrance. If the families are staying at different hotels, compare two 17-seat Tempo Travellers.'],
          ['The last trip home','Share the reception finish time and the name of the person who can approve a later departure. Ask for the extra-hour charge for each vehicle.']
        ],
        action:'Check both vehicles', request:'Hi RDB Travels, please quote for our wedding in Ahmedabad.\nDate and venue: \nCouple’s car, stops and timings: \nGuest pickups and headcount by hotel: \nReturn times: \nPlease show the cost and extra-hour rate for each vehicle.',
        related:['/bus-hire-ahmedabad#group-visit','Compare transport for 30 guests']
      }
    ],
    faq: [
      ['Should I compare a day package with a per-kilometre rate?','Yes. Give both operators the same start time, stops and finish time. Ask for the day package with extra hours included in the total. For a distance quote, check the minimum kilometres and the cost of waiting between visits.'],
      ['Can I get a car on rent in Ahmedabad for one day?','Yes. Tell us the first pickup, last drop and approximate hours. If you’re comparing a full day with two separate rides, include how long you’ll want the driver to wait.'],
      ['What should I check before I rent a car in Ahmedabad?','Check whether the quoted hours start at your address or when the car leaves the garage. Confirm the distance allowance, overtime rate and any separate charges for parking.'],
      ['Can I get an Innova Crysta on rent in Ahmedabad for a wedding?','Ask us to check your dates and the number of passenger seats. If the couple needs the car between venues, include the waiting time and the last drop after the reception.'],
      ['Which rental car in Ahmedabad works best for a day of meetings?','For one or two visitors moving between offices, a sedan usually works well. If you have several passengers and airport luggage, compare the larger cars before deciding.'],
      ['How much does it cost to rent a car with a driver in Ahmedabad?','For a local hire, the car, hours and distance all affect the fare. Send your start time, stops and final drop for a written quote. Check what each extra hour or kilometre would cost.'],
      ['Can I hire a car for just a few hours?','Send your pickup and expected finish time. We can check the shortest suitable hire and compare it with a point-to-point drop.'],
      ['Can I book a car for a full day of sightseeing?','Yes. Send your list of places and flag anything with a fixed entry time. Include your hotel pickup and the last stop so we can plan the day around both.'],
      ['Does my Ahmedabad car rental include a driver?','Yes. You don’t need to book a separate chauffeur service. For an overnight trip, ask whether the quote includes the driver’s night allowance.'],
      ['Do you offer self-drive cars?','We arrange cars with drivers only. You won’t need to drive or collect a rental car from an office.'],
      ['Can I book an Innova Crysta specifically?','Tell us if the Crysta is important to you. We’ll check availability and the seating layout before you decide.'],
      ['Which car works for four adults with luggage?','A sedan has four passenger seats, but the boot may be tight with large bags. Send your suitcase count so we can compare an Ertiga or Innova with the sedan.'],
      ['Can the driver pick up a colleague on the way?','Yes. Share both pickup points and the time you need to reach the meeting. Include a second drop too if you need one.'],
      ['Can I take the car outside Ahmedabad?','Yes. Tell us which towns you’ll visit when you enquire. Outstation trips can have different distance minimums and charges from a local booking.'],
      ['What if my meeting runs late?','Contact us as soon as you know. We’ll check whether the driver can stay and what the extra time would cost.']
    ]
  },
  'tempo-traveller-hire': {
    heading:'Tempo Traveller hire in Ahmedabad',
    title:'Tempo Traveller Hire in Ahmedabad | 12 to 26 Seats | RDB',
    desc:'Compare 12, 14, 17 and 26-seater Tempo Travellers with drivers in Ahmedabad. Get a quote for a family tour, wedding or work trip.',
    lead:'When everyone wants to travel together, count bags as well as seats. We’ll check the space for your group and whether a Tempo Traveller can reach each pickup point.',
    photo:'riverfront-tempo', vehicles:['t12','t14','t17','t26'],
    guide:'Choosing a Tempo Traveller for your group',
    notes:[
      ['A family trip to Rajasthan','For 12 people on a weekend in Udaipur, send the number of suitcases before choosing a 12-seater. Consider the 14 or 17-seater if you need room for more bags.'],
      ['A wedding in Ahmedabad','Group guests by hotel and arrival time. A smaller vehicle making two runs may suit staggered arrivals better than one large pickup.'],
      ['A tour with older passengers','Ask for the step height, seat layout and access to the aisle. Tell us how often you’d like to stop.']
    ],
    sections: [
      {
        id:'seat-comparison', heading:'12 or 17 seats for a family trip?',
        intro:'RDB Travels arranges 12, 14, 17 and 26-seat Tempo Travellers from Ahmedabad. These are passenger seats. The driver has a separate seat.',
        items:[
          ['12 passengers travelling light','A 12-seater leaves no spare passenger seats. Send your suitcase count and ask for a photo of the luggage area before choosing it for an overnight trip.'],
          ['Two families with children','For 12 people, the 17-seater leaves five seats free. If relatives join in Vadodara on the way to Mumbai, count everyone on the busiest stretch and check luggage space separately.'],
          ['One route, two quotes','For Ahmedabad to Udaipur, tell us whether the trip ends at the hotel or includes sightseeing and a return. Ask for both totals with the same stops, driver allowance, minimum kilometres and tolls.']
        ],
        action:'Compare both fares', request:'Hi RDB Travels, please compare a 12-seat and a 17-seat Tempo Traveller for the same trip.\nDates and pickup: \nRoute and last drop: \nPassengers and bags: \nPlease include minimum kilometres, driver allowance and any tolls, permits or parking payable separately.'
      }
    ],
    faq:[
      ['How do I get a Tempo Traveller on rent in Ahmedabad for a family trip?','Send the date and route with a count of adults, children and bags. Choose a pickup point with room for everyone to board and mention any stops before you leave the city.'],
      ['How do I compare 12 and 17-seater Tempo Traveller prices in Ahmedabad?','Request both fares for the same route and hours. If all 12 passengers are bringing large bags, ask to see the luggage area before choosing the smaller vehicle.'],
      ['Which vehicle should I book for 20 passengers?','Ask for the 26-seater Maharaja Tempo. It has room for the whole group with seats to spare. If your pickup lane is narrow, discuss an alternative boarding point or two smaller vehicles.'],
      ['What’s the price of a 17-seater Tempo Traveller in Ahmedabad?','A local wedding shuttle and a two-day tour use the vehicle differently. Send the date, pickup points and return time. Ask for the total with any minimum kilometres and driver allowance.'],
      ['Can I hire a 12-seater for an airport pickup?','Yes. Include the flight number, passenger count and number of bags. With 12 people and international luggage, a larger vehicle may be a better fit.'],
      ['Does the seat count include the driver?','No. A 12-seater has space for 12 passengers plus the driver. Ask us to confirm the layout for your date.'],
      ['What is the difference between a Tempo Traveller and a mini bus?','Our Tempo Traveller options go up to 26 seats. For 27 to 32 people, compare a 32-seater mini bus with two smaller vehicles if the group is leaving from different places.'],
      ['Can we travel to Udaipur and Jaipur with the same vehicle?','Ask for a multi-day booking. Share the nights in each city and daily sightseeing plans so the team can check availability for the whole trip.'],
      ['Can I see the seating before I book?','Ask for a recent interior photo of the available vehicle. The pictures on this page illustrate the vehicle classes. Seat spacing and luggage storage can vary.']
    ]
  },
  'bus-hire': {
    heading:'Bus and mini bus hire in Ahmedabad',
    title:'Bus and Mini Bus Hire in Ahmedabad | RDB Travels',
    desc:'Hire a 32-seater mini bus or a 45 or 56-seat coach with a driver in Ahmedabad. Plan guest pickups for a wedding, staff outing or group tour.',
    lead:'Start with the number of people travelling at the same time. We’ll help you choose a mini bus or a larger coach and work out where guests can board.',
    photo:'highway-coach', vehicles:['b32','b45','b56'],
    guide:'Plan the pickup before choosing a bus',
    notes:[
      ['Hotel to wedding venue','Share both entrance locations. A coach may need to stop outside the gate even if cars can drive right up to reception.'],
      ['Office and factory visits','Send shift times and the visitor gate location. Include a contact person at each end for changes on the day.'],
      ['Overnight tours','Tell us how many bags will travel with the group. Check luggage storage, parking at each hotel and the driver’s overnight allowance.']
    ],
    sections:[{
      id:'group-visit', heading:'Transport for 30 people in Ahmedabad',
      intro:'A 32-seat mini bus carries all 30 passengers with two spare seats. Two 17-seat Tempo Travellers can start from different locations. We can quote both arrangements for the same day.',
      items:[
        ['One office or hotel','Send the pickup entrance and the time everyone needs to arrive. For a factory visit, check which gate accepts buses and how far the group will walk.'],
        ['Two pickup points','If 16 people leave from a hotel and 14 from the office, each group fits in a 17-seater. Share the luggage count for each vehicle.'],
        ['Compare the full cost','Ask for the combined cost of both smaller vehicles, including any separate parking and tolls. Compare that total with one bus for the same return time.']
      ],
      action:'Request a group quote', request:'Hi RDB Travels, please compare one 32-seat mini bus with two 17-seat Tempo Travellers for 30 people.\nVisit date and destination: \nPickup points and people at each: \nArrival deadline and return time: \nLuggage and access requirements: '
    }],
    faq:[
      ['Can I get a mini bus on rent in Ahmedabad for wedding guests?','Yes. For a group of up to 32, share the hotel entrances, ceremony time and return schedule. If guests are leaving in batches, ask about multiple runs.'],
      ['How much does a mini bus cost to hire in Ahmedabad?','Send your route, date and total hours. For a wedding shuttle, include the number of runs between the hotel and venue. We’ll quote the 32-seater and flag any separate parking or waiting charges.'],
      ['Which bus should I hire for 40 guests?','A 45-seater gives a group of 40 five spare seats. If guests arrive at different times, check whether separate pickups would work better.'],
      ['Can I rent a 25-seater bus?','For 25 passengers, compare a 26-seater Maharaja Tempo Traveller with a 32-seater mini bus. The better fit depends on luggage and access at your destination.'],
      ['Is a 12-seater mini bus available?','For 12 passengers, ask about a Tempo Traveller. The smallest bus listed here seats 32.'],
      ['Can I book a Volvo for a group tour?','Yes. Ask about the 56-seater coach for your dates. Confirm the model and seating plan before collecting payments from the group.'],
      ['Can the bus collect guests from several hotels?','Yes, if the entrances and timing allow it. Share a map pin for each hotel and the number of people boarding there.'],
      ['How do I quote a return after a late wedding?','Give us the approximate finish time and say whether everyone will leave together. Include the date of the return if it falls after midnight.']
    ]
  },
  'airport-transfer': {
    heading:'Ahmedabad airport taxi service',
    title:'Ahmedabad Airport Taxi | Fixed City Fares | RDB Travels',
    desc:'Book an Ahmedabad airport taxi with a confirmed city fare and no surge pricing. Arrange a pickup after midnight or a transfer to Gandhinagar.',
    lead:'RDB Travels offers fixed fares for confirmed city transfers to and from Sardar Vallabhbhai Patel International Airport (AMD). Your fare won’t surge if you land after midnight. Send your flight number and drop address to check the price.',
    photo:'airport', vehicles:['sedan','ertiga','innova'],
    guide:'Meeting your driver at Ahmedabad airport',
    notes:[
      ['Before you fly','Share the terminal on your ticket and a contact number that will work after you land. If a relative is arranging the pickup, include the passenger’s name.'],
      ['After you land','Check the agreed meeting point in your booking chat. Once you have your bags, let the driver know which exit you’re at.'],
      ['Going beyond the city','If you’re continuing to Vadodara, Rajkot or Udaipur, give us the final address when you book. We can plan a direct transfer from the airport.']
    ],
    sections: [
      {
        id:'after-midnight', heading:'Landing after midnight in Ahmedabad?',
        intro:'We arrange late-night pickups for international and domestic arrivals. Send the flight number before you travel so your driver can track the arrival. Our Nikol office will confirm the car and pickup time.',
        items:[
          ['Use the date you land','If your flight leaves on Friday and arrives at 1 am on Saturday, book for Saturday. Send the flight number, terminal and drop address.'],
          ['Agree on where to meet','Before boarding, confirm who will call the passenger and where to meet after baggage claim. If the flight changes, tell us in the booking chat so we can recheck the pickup.'],
          ['What the fixed fare covers','The fixed fare applies to the city trip you booked. Parking and tolls are charged at actual cost. If you want to add a stop or continue out of town, check the revised fare first.']
        ],
        action:'Check a late pickup', request:'Hi RDB Travels, please check an Ahmedabad airport pickup after midnight.\nArrival date and local time: \nFlight number and terminal: \nDrop address: \nPeople and bags: \nPlease confirm the meeting point, fixed city fare and any separate charges for parking or tolls.'
      }
    ],
    faq:[
      ['Can I get a cab from Ahmedabad airport to Gandhinagar or GIFT City?','Yes. Send the flight number and the gate or office address. Include your appointment time and whether you need a return to the airport later that day.'],
      ['What are the taxi rates at Ahmedabad airport?','Send the pickup and drop addresses, date and passenger count. We’ll confirm a fixed fare for a city transfer. For an onward journey outside Ahmedabad, ask for a separate outstation quote.'],
      ['Can I book an airport taxi before I fly?','Yes. Send the flight number, arrival date, passenger count and destination. Check the meeting point and driver contact details before boarding.'],
      ['How do I know my late-night pickup is confirmed?','A WhatsApp enquiry starts the conversation. Check that our team has confirmed the arrival date, time, fare and meeting point. Ask when you’ll receive the driver’s number.'],
      ['What if my flight is delayed?','Your driver tracks the flight using the number you share. There’s no waiting charge for a flight delay. If the airline changes your flight number, send us the new one so we can update the pickup.'],
      ['Is airport parking included?','Parking is separate from the city fare. You pay the actual parking cost. If the hotel or your office is covering the trip, confirm who will settle that amount.'],
      ['Can you pick up my parents if I’m not travelling?','Yes. Share their names and a working phone number. Tell us who should receive the booking details and agree on a meeting point they can recognise.'],
      ['Can I take a taxi straight from Ahmedabad airport to Udaipur?','Yes. Give us the address in Udaipur, the flight time and any stops you’ll need. Ask for an outstation quote from the airport.'],
      ['Which cab should I book for four large suitcases?','Tell us the number of passengers as well. An Ertiga or Innova may have room with the rear seats folded. A full car with four large suitcases may need a bigger vehicle.'],
      ['Do you arrange pickups for a group arriving on different flights?','Yes. Send a list of arrivals with the number of people on each flight. We can compare one group pickup with separate trips.'],
      ['Can I book a drop at Mumbai airport from Ahmedabad?','Yes. That’s an intercity journey. Share your departure date, terminal and flight time so the team can plan the drive from Ahmedabad.']
    ]
  },
  'outstation-cab': {
    heading:'Outstation taxi service from Ahmedabad',
    title:'Outstation Cabs from Ahmedabad | One Way or Return | RDB',
    desc:'Book a one-way cab or return taxi from Ahmedabad to Mumbai, Surat, Rajkot or Udaipur. Check drive times and request a fare for your stops.',
    lead:'Choose a one-way drop, a return trip or a car that stays with you for several days. We’ll price the route around your last stop and the time you need the driver.',
    photo:'mpv-ertiga', vehicles:['sedan','innova','t17'],
    guide:'Which trip should I ask for?',
    notes:[
      ['One-way cab','If your trip ends when you get out of the car, send the drop address. Check the total fare for that date, including any return mileage in the calculation.'],
      ['Same-day return','If you have a meeting in Vadodara or a family event in Surat, tell us how long you expect to stay. Waiting time can affect the total.'],
      ['A car for several days','List each overnight stop and local visit. Ask how daily distance minimums, driver allowance and overnight stays are calculated.']
    ],
    faq:[
      ['How do I choose the best taxi service in Ahmedabad for outstation travel?','Compare written quotes for the same vehicle and stops. Ask how the provider counts kilometres and overnight stays, and whom to call if your return plans change.'],
      ['How do I book a one-way cab from Ahmedabad?','Send both addresses, your date and the number of passengers. Say that you only need a drop. The team will check one-way availability and quote the trip before you book.'],
      ['What are the rates for outstation taxis from Ahmedabad?','The route, vehicle and time you keep the car affect the fare. Compare the total for your dates, including driver allowance, tolls, parking, applicable permits and tax.'],
      ['Will I pay return kilometres on a one-way trip?','Ask how the distance is calculated for your booking. A one-way drop and the kilometres used to price the vehicle can differ. Check the final amount before confirming.'],
      ['Is a round trip cheaper than two separate cabs?','It depends on how long you stay. For a short meeting, waiting may cost less than another pickup. For a week away, compare two one-way quotes with keeping the car.'],
      ['Can I add a stop in Vadodara on the way to Mumbai?','Yes. Share the exact address and how long you plan to stay. We can include the additional driving and waiting in your quote.'],
      ['Can I hire a cab for a trip across Gujarat and Rajasthan?','Yes. Send the cities in order, your hotel dates and where you need the final drop. Ask which state permits apply to the itinerary.'],
      ['How do I plan an early departure?','Give the time you need to arrive and the pickup address. We’ll check driver availability and work back from the appointment, allowing time for breaks.'],
      ['Is a sedan big enough for a family of four?','For a short trip with light bags, a sedan has four passenger seats. For a longer holiday, check boot space against the size and number of suitcases.'],
      ['Can we take a Tempo Traveller out of town?','Yes. Tell us how many passengers and bags you have. For a tour, include each overnight stop and any local visits.'],
      ['Can I change the return date?','Contact the team before changing your plans. We’ll check availability for the extra day and tell you how the fare would change.']
    ]
  }
};
