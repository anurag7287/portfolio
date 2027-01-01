/* All public portfolio copy is here. Relative asset paths work under /portfolio/ and offline. */
window.PORTFOLIO = {
 name: "Anurag Ranjan",
 email: "anuragishu24@gmail.com",
 location: "Dhanbad, Jharkhand",
 github: "https://github.com/anurag7287",
 categories: [
  {id:"cad", name:"CAD Design", model:"impeller", intro:"Part modelling and assembly design in PTC Creo, with interactive 3D views."},
  {id:"data", name:"Data Projects", model:"data", intro:"An interactive Power BI dashboard for comparing tech product performance."},
  {id:"college", name:"College Projects", model:"ev", intro:"Leading a team to fabricate and assemble an electric rickshaw-style vehicle."}
 ],
 projects:[
  {id:"tool-holder",category:"cad",title:"Mechanical tool holder",model:"holder",field:"PTC Creo",verb:"Assembly design",
    summary:"I built this tool holder in Creo as a set of separate parts. The handle turns the adjustment screw, while the swivel plate lets the holder change angle. I used contrasting colours to make the connections easy to follow.",
    focus:"How the parts fit",detail:"The blue bracket carries the front clamp. Behind it, the red slide sits against the swivel plate. Use the exploded view to separate these groups and see where the fasteners line up.",
    caption:"3D illustration based on my Creo assembly",
    images:[{src:"assets/creo-tool-holder.webp",alt:"Creo assembly with a blue front bracket, red slide, green clamping screw and a hand crank",size:[831,515],crop:[140,109,650,380]}],
    points:[
      {title:"Adjustment handle",description:"The crossbar gives the operator leverage to turn the screw above the slide.",at:[533,171],side:"right"},
      {title:"Clamping screw",description:"The green screw passes through the front of the blue bracket to hold the tool in place.",at:[404,419],side:"left"}
    ]},
  {id:"centrifugal-impeller",category:"cad",title:"Centrifugal impeller",model:"rotor",field:"PTC Creo",verb:"Surface modelling",
    summary:"I created the hub and backplate with a revolved profile in Creo. I then shaped a single curved blade, gave it thickness and repeated it around the axis to form evenly spaced flow passages.",
    focus:"From one blade to a full wheel",detail:"Each blade curves from the centre towards the rim. I used a boundary blend to shape the blade surface before thickening it. The circular pattern carries the same profile around the hub.",
    caption:"3D illustration based on my Creo impeller",
    images:[{src:"assets/creo-impeller.webp",alt:"Creo model of a centrifugal impeller with curved yellow vanes and a central bore",size:[823,493],crop:[211,115,546,370]}],
    points:[
      {title:"Central hub",description:"The bore in the raised hub is the connection point for the drive shaft.",at:[455,240],side:"left"},
      {title:"Curved vanes",description:"Repeating one blade around the hub keeps the spacing consistent between neighbouring vanes.",at:[566,316],side:"right"}
    ]},
  {id:"flanged-housing",category:"cad",title:"Flanged housing",model:"housing",field:"PTC Creo",verb:"Solid modelling",
    summary:"I modelled a hollow cylindrical body with a side opening at right angles to the main bore. I joined the two curved walls and added drilled mounting lugs around the side opening and the base.",
    focus:"Two intersecting bores",detail:"The upright body steps down to a narrower base. A short branch meets it from the side, with four drilled lugs around the opening. Rotate the model to compare those lugs with the ones around the base.",
    caption:"3D illustration based on my Creo housing",
    images:[{src:"assets/creo-housing.webp",alt:"Grey Creo housing with intersecting cylindrical openings and drilled mounting lugs",size:[1426,762],crop:[212,2,1018,700]}],
    points:[
      {title:"Side branch",description:"The circular side opening meets the main bore at a right angle. Four lugs surround its rim.",at:[899,296],side:"right"},
      {title:"Mounting lugs",description:"The holes in the raised lugs provide fixing points around the stepped base.",at:[505,605],side:"left"}
    ]},
  {id:"global-sales", category:"data", title:"Global sales performance", field:"Microsoft Excel", source:"excel",
    verb:"PivotTables & slicers",period:"Jan – May 2026",
    summary:"I built an Excel dashboard to compare revenue, costs and profit margins across five regions. I connected three PivotTables to slicers so a single selection updates the whole report.",
    finding:"Laptops generated the most revenue, while accessories had the highest margin at 60%.",
    images:[{src:"assets/global-sales-excel.webp",alt:"My Excel dashboard with revenue and margin charts, customer segments and four slicers",width:1907,height:772}]},
  {id:"product-dashboard", category:"data", title:"Tech product sales", field:"Power BI", source:"bi",
    verb:"Sales analysis",period:"Sep 2023 – Sep 2024",
    summary:"I used Power BI to analyse 1,000 transactions across 28 Indian states. The report connects monthly demand with product sales, payment methods and sales channels.",
    finding:"External hard drives led sales at ₹5.76 million, ahead of printers and smartphones.",
    images:[{src:"assets/tech-products-powerbi.webp",alt:"My Power BI report showing technology sales by state, month, product, channel and payment type",width:1386,height:782}]},
  {id:"electric-car",category:"college",title:"Electric rickshaw development",model:"ev",field:"Automotive engineering",verb:"Team leader",
    summary:"I led a team during our college vehicle development project. We fabricated the chassis using welding, drilling and other machining processes, then assembled its components into an electric rickshaw-style vehicle.",
    caption:"Interactive 3D concept based on my description. Dimensions and component details are illustrative.",images:[],
    workflow:[
      {title:"Chassis fabrication",short:"Chassis",desc:"We fabricated the chassis by joining its structural members with welding. The frame provided the foundation for assembling the vehicle.",note:"Welded structural members"},
      {title:"Drilling & machining",short:"Machining",desc:"We used drilling and other machining processes to prepare the parts needed for assembly and create mounting connections.",note:"Drilled mounting points"},
      {title:"Component assembly",short:"Assembly",desc:"We brought the fabricated and machined parts together, assembling the individual components onto the chassis.",note:"Rolling chassis and components"},
      {title:"Vehicle integration",short:"Vehicle",desc:"Through team coordination and hands-on fabrication, we assembled the parts into an e-rickshaw-style vehicle.",note:"Complete vehicle concept"}
    ]}
 ],
 skills:[
  {id:"design",title:"Mechanical design & manufacturing",description:"Part design, assemblies, engineering drawings and hands-on fabrication.",
   caption:"From my Creo projects",visuals:[{src:"assets/creo-housing.webp",alt:"Flanged housing designed in Creo",size:[1426,762]},{src:"assets/creo-impeller.webp",alt:"My centrifugal impeller model in Creo",size:[823,493]}],
   list:[{name:"PTC Creo",symbol:"Cr",color:"#475e37"},{name:"SolidWorks",symbol:"SW",color:"#ad463c"},{name:"3D modelling & drafting",symbol:"3D",color:"#455d71"},{name:"3D printing",symbol:"P",color:"#665843"},{name:"Welding, drilling & machining",symbol:"M",color:"#78623c"}],
   relatedType:"category",related:"cad",relatedLabel:"Explore my CAD projects"},
  {id:"analysis",title:"Data analysis & reporting",description:"Supporting engineering and business decisions with clear, interactive reports.",
   caption:"From my analytics projects",visuals:[{src:"assets/tech-products-powerbi.webp",alt:"My interactive Power BI technology sales dashboard",size:[1386,782]},{src:"assets/global-sales-excel.webp",alt:"My Excel sales performance dashboard",size:[1907,772]}],
   list:[{name:"Microsoft Excel",symbol:"X",color:"#257547"},{name:"Power BI",symbol:"BI",color:"#92721e"},{name:"MySQL",symbol:"SQL",color:"#38667b"},{name:"Python (basic)",symbol:"Py",color:"#3f607e"},{name:"Google Sheets",symbol:"S",color:"#347859"}],
   relatedType:"category",related:"data",relatedLabel:"Explore my data projects"},
  {id:"documentation",title:"Technical documentation & AI",description:"Communicating designs, preparing documents and supporting research and learning.",
   caption:"Technical reports & AI tools",visuals:[{src:"assets/documentation-workspace.jpg",alt:"Illustrative workspace with technical documents and AI-assisted writing",size:[960,720]}],
   list:[{name:"Microsoft Word",symbol:"W",color:"#355b98"},{name:"Microsoft PowerPoint",symbol:"P",color:"#b15337"},{name:"ChatGPT",symbol:"AI",color:"#28736a"},{name:"Gemini",symbol:"G",color:"#59649c"}],
   relatedType:"section",related:"work",relatedLabel:"Explore my projects"}
 ],
 education:[
  {date:"Jan 2025",name:"M.Tech studies in Mechanical Engineering",issuer:"Sardar Vallabhbhai National Institute of Technology (SVNIT)",detail:"Discontinued in January 2025. Degree not completed."},
  {date:"2020 – 2023",name:"B.Tech in Mechanical Engineering",issuer:"Lovely Professional University, Phagwara",detail:"70.6%"},
  {date:"2016 – 2019",name:"Diploma in Automobile Engineering",issuer:"K.K. Polytechnic, Dhanbad · S.B.T.E. Board",detail:"72%"},
  {date:"2015",name:"Class X",issuer:"D.A.V. Public · CBSE",detail:"82.65%"}
 ],
 certificates:[
  {id:"creo", title:"Advanced Modeling and Assembly Using Creo", topic:"Mechanical design", issuer:"Lovely Professional University", issued:"18 Aug 2021", date:"2021-08-18", duration:"Six-week summer training", image:"assets/certificate-creo.webp", size:[970,686],
   description:"I completed six weeks of in-house summer training in advanced Creo modelling and assembly through LPU’s School of Mechanical Engineering. This training built a foundation for my CAD designs and mechanical assemblies.",
   skills:["Part modelling","Assembly design","PTC Creo"], related:"cad", relatedLabel:"View CAD projects"},
  {id:"excel", title:"Microsoft Excel Beginners To Advance", topic:"Spreadsheet analytics", issuer:"Skill Course", issued:"18 Jun 2026", date:"2026-06-18", image:"assets/certificate-excel.webp", size:[2048,1448],
   description:"This Excel course strengthened my spreadsheet and data analysis skills. I applied these skills in my Global Sales Performance dashboard using PivotTables, slicers and charts.",
   skills:["PivotTables","Slicers","Dashboards"], related:"global-sales", relatedLabel:"View Excel project"},
  {id:"powerbi", title:"30 Days Power BI Micro Course", topic:"Data visualisation", issuer:"SkillCourse", issued:"12 Jun 2026", date:"2026-06-12", duration:"30 days", image:"assets/certificate-powerbi.webp", size:[2048,1448],
   description:"I completed a 30-day Power BI course and developed skills in visual reporting. My Tech Product Sales project demonstrates how I use interactive reports to explore sales trends and product performance.",
   skills:["Power BI","Visual reporting","Data analysis"], related:"product-dashboard", relatedLabel:"View Power BI project"},
  {id:"dfe", title:"Digital Forensics Essentials (DFE)", topic:"Digital forensics", issuer:"CodeRed from EC-Council", issued:"11 Feb 2023", date:"2023-02-11", image:"assets/certificate-dfe.webp", size:[1591,1202],
   description:"I completed the Digital Forensics Essentials course, expanding my understanding of digital evidence and the fundamentals of forensic investigation. It complements my interest in technology and analytical problem-solving.",
   skills:["Digital evidence","Forensics fundamentals","Analytical thinking"]}

 ]
};
