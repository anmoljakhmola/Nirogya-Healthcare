// Paragraphs that change with the kind of neighbourhood and the kind of service.
export const HOME_LABEL={kothi:'Mostly independent houses',mixed:'Houses, floors and government quarters',flats:'Flats and housing societies',village:'Village lanes and close-set houses',campus:'Institutions, with some residences',works:'Industrial and transport area'};
export const ACCESS={
 kothi:l=>`Homes in ${l} are mostly independent houses, so parking and entry are rarely a problem. What matters more is the inside: which floor the patient sleeps on, and whether there is a bathroom on the same level.`,
 mixed:l=>`${l} has a mix of government quarters, independent houses and families living on separate floors. Tell us the floor when you call. It decides how we plan equipment, stairs and timings.`,
 flats:l=>`Many homes in ${l} are flats. Give us the block, floor and gate details, and let security know a caregiver is coming. That saves time on the first day.`,
 village:l=>`Lanes in ${l} can be narrow and house numbers do not always run in order. A landmark and a phone call on arrival work better than a map pin, so we plan the first visit that way.`,
 campus:l=>`${l} is mostly institutional, with hostels, staff housing and a few homes. Tell us the gate and block so that entry can be arranged before the visit.`,
 works:l=>`${l} is a working area with some residences, hostels and staff quarters. Share the plot number and the nearest gate. Morning and evening traffic can add time, so we fix visits around it.`,
};
const T={
 stay:{
  kothi:'For day or live-in care, a ground-floor room close to a bathroom works best. If the bedroom is upstairs, consider moving the bed down for a few weeks.',
  mixed:'Space is often shared, so we agree on where the caregiver will sit, rest and keep supplies before the first shift begins.',
  flats:'Lifts make daily care easier, but check that it works late in the evening and that the caregiver’s name is on the society’s entry list.',
  village:'Families here often live together, which helps. We agree early on who gives instructions, so the caregiver is not asked to follow three people at once.',
  campus:'Hostel and staff housing may have visiting hours. We settle entry permission and shift timings with you first.',
  works:'Shift workers’ homes often need care at odd hours. Tell us the hours you are away and we will plan duty around them.'},
 equip:{
  kothi:'A hospital bed usually goes in without trouble on the ground floor. Check the width of the turn into the bedroom, and which sockets have inverter backup.',
  mixed:'Staircases can be tight for a hospital bed or oxygen concentrator. Send us a photo of the stairs and the room, and we will tell you what will fit.',
  flats:'Measure the lift: many do not take a bed frame in one piece. Ask the society about power backup for the flat, not just for the common areas.',
  village:'An air mattress, oxygen concentrator and folding bed can usually be carried in by hand where a vehicle cannot reach. Power backup matters most, so plan it first.',
  campus:'Check with the warden or estate office before bringing in a bed, oxygen or other equipment.',
  works:'Voltage can dip in industrial areas. A stabiliser and a tested inverter are worth having before any machine is switched on.'},
 visit:{
  kothi:'All we need is a firm bed or chair, good light and some floor space. A driveway or lawn is useful for walking practice.',
  mixed:'A single room is enough. If several people share the house, pick a time when the room is free for an hour.',
  flats:'A bedroom or the corridor outside works well. Corridors and society parks are good for walking practice too.',
  village:'One quiet room is enough. We call from the nearest landmark so someone can guide us to the door.',
  campus:'A hostel or staff room is fine for a visit. Keep your identity card handy for the gate.',
  works:'Early morning and late evening slots suit many families here. Ask for them when you call.'},
 stairs:{
  kothi:'Bedrooms on the first floor are common here, with a turning staircase. We look at the landing first, because the turn is harder than the steps.',
  mixed:'Many families live on the first or second floor without a lift. We count steps and landings with you on the phone before sending the team.',
  flats:'Older blocks often have three floors and no lift. In newer societies we are usually needed when the lift is out of service or too small for a chair.',
  village:'Stairs can be steep and narrow, sometimes without a rail. We may send an extra helper, so do describe them honestly.',
  campus:'Hostels and older blocks may have long staircases. Ask if a service lift is available before we come.',
  works:'Quarters above workshops often have steep metal stairs. A photo helps us bring the right chair and enough people.'},
 quiet:{
  kothi:'Choose a back bedroom, away from the gate and the road. Keep pets out for the recording.',
  mixed:'Ask others in the house to keep the television low during the test. A fan is fine.',
  flats:'A bedroom away from the lift and the common stairs gives the cleanest recording.',
  village:'Evenings can be lively, so we start a little later if needed. Pick the innermost room.',
  campus:'Hostel corridors are noisy at night. A staff room or home is usually better for this test.',
  works:'If there is night machinery nearby, tell us. The clinic may be the better place for this test.'},
};
export const local=(tag,home)=>(T[tag]||{})[home]||'';
