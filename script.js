function showSDG(id) {
  let sdg = {
    1: "End poverty everywhere.",
    2: "End hunger and improve nutrition.",
    3: "Ensure healthy lives and well-being.",
    4: "Provide quality education for all.",
    5: "Achieve gender equality.",
    6: "Ensure clean water and sanitation.",
    7: "Provide affordable clean energy.",
    8: "Promote decent work and growth.",
    9: "Build infrastructure and innovation.",
    10: "Reduce inequalities.",
    11: "Make cities safe and sustainable.",
    12: "Promote responsible consumption.",
    13: "Take action on climate change.",
    14: "Protect oceans and marine life.",
    15: "Protect ecosystems and forests.",
    16: "Promote peace and justice.",
    17: "Strengthen global partnerships."
  };

  document.getElementById("sdgInfo").textContent = sdg[id];
}