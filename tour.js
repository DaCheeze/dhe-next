const roomImages = Object.fromEntries([...all('.class-photo img')].map(im=>[im.dataset.room,im.dataset.src]))
function setupSchoolTour() {
  const rooms = [
    {
      name: 'Classroom', slug: 'classroom',
      example: 'A teacher can’t sign in before the first bell. Our help desk can check the account and the device while the class gets started.',
      services: [
        'Troubleshoot remotely and confirm on-site availability.',
        'Manage Google Workspace accounts and access.',
        'Prepare and enroll Chromebooks for new classes.'
      ]
    },
    {
      name: 'Library', slug: 'library',
      example: 'Students share computers throughout the day. DHE keeps those devices current and helps staff resolve problems between sessions.',
      services: [
        'Monitor shared Windows and Apple devices.',
        'Apply updates and manage device policies.',
        'Help librarians resolve account and application issues.'
      ]
    },
    {
      name: 'Gym', slug: 'gym',
      example: 'A packed gym changes the demands on school Wi-Fi. DHE helps staff troubleshoot connections and plan for busy events.',
      services: [
        'Investigate connectivity issues through the help desk.',
        'Support staff laptops used for games and assemblies.',
        'Plan guest Wi-Fi and AV upgrades as separate projects.'
      ]
    },
    {
      name: 'Computer Lab', slug: 'computer-lab',
      example: 'A lab computer reports suspicious activity. Our security team can investigate the alert and help the school respond.',
      services: [
        'With managed detection and response, monitor covered devices 24/7 and follow the district’s escalation plan.',
        'Manage security policies and software updates.',
        'Coordinate diagnostics and repairs for failing devices.'
      ]
    },
    {
      name: 'Front Office', slug: 'front-office',
      example: 'A staff member receives an email that looks like it came from the principal. DHE helps investigate suspicious messages and protect accounts.',
      services: [
        'Monitor staff accounts for signs of takeover.',
        'Manage email protection and domain authentication.',
        'Run phishing awareness training for staff.'
      ]
    },
    {
      name: 'Server Room', slug: 'server-room',
      example: 'A file server fails during the school day. DHE helps restore backed-up data and checks that staff can access it again.',
      services: [
        'Back up on-site systems and Microsoft 365 data.',
        'Keep off-site copies and test restores.',
        'Manage Azure workloads and cloud access.'
      ]
    }
  ]
  // Bounds are left, top, right, bottom on the 1536 x 1024 interior.
  // Repeated pieces of hardware share service information and a menu entry.
  const inventories = {
    'library': [
      {
        name: "Self-checkout kiosk", slug: 'checkout', boxes: [[214,298,370,753]],
        example: "A student scans a book but the checkout never finishes. DHE can test the kiosk connection and help the librarian work with the catalog provider.",
        services: ["Check the connection to the library catalog.","Keep the kiosk app and operating system current.","Test a checkout and return with staff."]
      },
      {
        name: "Circulation computer", slug: 'circulation', boxes: [[1102,422,1279,562]],
        example: "The librarian can sign in, but the circulation app won’t open. We can check the staff profile and restore access.",
        services: ["Manage staff accounts and app permissions.","Troubleshoot catalog software and updates.","Set up a replacement workstation when needed."]
      },
      {
        name: "Barcode scanner", slug: 'scanner', boxes: [[1280,472,1368,574]],
        example: "A scanner beeps, but the book number never appears. We can trace the problem from the scanner to the checkout screen.",
        services: ["Check the USB connection and input settings.","Test common library barcode formats.","Source a compatible replacement if needed."]
      },
      {
        name: "Research laptop", slug: 'laptop', boxes: [[294,702,555,933]],
        example: "A research site opens for one class but not the next. We can compare browser and account settings across shared laptops.",
        services: ["Deploy browsers and research shortcuts.","Troubleshoot student sign-ins.","Reset shared profiles between sessions."]
      },
      {
        name: "Reading tablet", slug: 'tablet', boxes: [[1016,749,1251,933]],
        example: "A new e-book won’t open on the shared tablet. We can check the reading app, account and available storage.",
        services: ["Enroll tablets in device management.","Deploy reading apps and accessibility settings.","Help prepare devices for the next checkout."]
      },
      {
        name: "Headphones", slug: 'headphones', boxes: [[557,806,702,914]],
        example: "A student can read the text but can’t hear the audiobook. We can test the device and headset separately.",
        services: ["Check playback and volume settings.","Verify compatibility with shared devices.","Help stock replacement headsets."]
      },
      {
        name: "Library display", slug: 'display', boxes: [[733,229,1151,424]],
        example: "The media display still shows last week’s announcements. We can check its connection and publishing schedule.",
        services: ["Restore the link to the signage player.","Review who can publish library updates.","Plan display and cabling upgrades."]
      },
      {
        name: "Network printer", slug: 'printer', boxes: [[1396,365,1512,455]],
        example: "Print jobs are reaching the wrong room. We can check the library queue and correct printer assignments.",
        services: ["Map the correct printer to shared laptops.","Clear stalled jobs and update drivers.","Coordinate service with the print vendor."]
      },
      {
        name: "Wi-Fi access point", slug: 'wifi', boxes: [[1289,2,1436,114]],
        example: "Students lose Wi-Fi between the stacks. We can test signal quality at the reading tables and along the shelves.",
        services: ["Review coverage and device counts.","Troubleshoot wireless sign-ins.","Recommend access point changes for weak spots."]
      }
    ],
    'gym': [
      {
        name: "Scoreboard", slug: 'scoreboard', boxes: [[313,207,557,326]],
        example: "The clock is running at the scorer’s table but the scoreboard is frozen. We can help isolate the connection problem.",
        services: ["Check the link between the console and display.","Test score updates with staff on supported models.","Coordinate equipment repairs with the vendor."]
      },
      {
        name: "Scoring console", slug: 'console', boxes: [[610,750,884,892]],
        example: "A substitute scorekeeper needs the console ready before tipoff. We can help staff check the setup before the teams arrive.",
        services: ["Check pairing with the vendor for supported models.","Test controls during a practice session.","Document the game-day setup for staff."]
      },
      {
        name: "Livestream camera", slug: 'camera', boxes: [[1370,270,1475,415]],
        example: "The court camera looks good locally, but the stream keeps freezing. We can test the network path to the streaming service.",
        services: ["Check bandwidth at the scorer’s table.","Test video and audio synchronization.","Review publishing access with school staff."]
      },
      {
        name: "Event laptop", slug: 'laptop', boxes: [[111,660,439,894]],
        example: "The athletics app needs an update just before a game. We can schedule updates around events and test the laptop in advance.",
        services: ["Manage event software and accounts.","Check display and camera connections.","Prepare a backup laptop for game days."]
      },
      {
        name: "Gym Wi-Fi", slug: 'wifi', boxes: [[1000,0,1150,100]],
        example: "Wi-Fi works at practice but slows down at a packed tournament. We can compare network demand before and during events.",
        services: ["Review peak device counts and coverage.","Check guest and staff network settings.","Plan capacity upgrades for large crowds."]
      },
      {
        name: "PA speakers", slug: 'speakers', boxes: [[202,192,296,329],[905,192,1004,329]],
        example: "Announcements reach one set of bleachers but not the other. We can help staff narrow down where the audio drops out.",
        services: ["Test playback from the event computer.","Check the selected audio output.","Coordinate speaker service with an AV partner."]
      },
      {
        name: "Announcer microphone", slug: 'microphone', boxes: [[964,614,1106,885]],
        example: "The microphone works in the gym but viewers online can’t hear it. We can check the separate audio feed to the stream.",
        services: ["Verify the selected microphone input.","Check recording permissions and levels.","Test a short recording with event staff."]
      },
      {
        name: "Audio mixer", slug: 'mixer', boxes: [[1154,751,1422,885]],
        example: "Music drowns out the announcer on the broadcast. We can help staff balance the mixer feed and recording software.",
        services: ["Check the mixer connection to the laptop.","Test microphone and music channels.","Document working settings for future games."]
      },
      {
        name: "Video display", slug: 'display', boxes: [[1040,201,1355,358]],
        example: "The assembly slides appear on the laptop but the wall display stays blank. We can check the connection before students arrive.",
        services: ["Test presentation and mirroring settings.","Check cables, adapters and display inputs.","Scope new displays and AV installation."]
      }
    ],
    'computer-lab': [
      {
        name: "Student workstations", slug: 'workstations', boxes: [[408,435,665,540],[971,440,1393,583]],
        example: "Half the class has a different version of the design app. DHE can bring the lab computers back to a common setup.",
        services: ["Deploy a standard set of apps and settings.","Schedule updates outside class hours.","Check software licenses before a new term."]
      },
      {
        name: "Desktop tower", slug: 'desktop', boxes: [[400,536,486,737]],
        example: "A lab computer freezes when students open complex projects. We can review performance and check the hardware.",
        services: ["Monitor storage, memory and system health.","Diagnose crashes and security alerts.","Plan upgrades around course requirements."]
      },
      {
        name: "Design monitor", slug: 'monitor', boxes: [[12,462,395,690]],
        example: "A 3D model looks stretched on one screen. We can compare the display settings with a working station.",
        services: ["Check resolution, scaling and refresh rate.","Update graphics drivers and test the app.","Match monitors to graphics workstations."]
      },
      {
        name: "3D printer", slug: '3d-printer', boxes: [[1341,284,1528,450]],
        example: "Students can design a model but can’t send it to the printer. We can check the design software and print connection.",
        services: ["Deploy approved slicing software.","Check printer access and network settings.","Coordinate hardware service with the supplier."]
      },
      {
        name: "Drawing tablet", slug: 'drawing-tablet', boxes: [[1080,710,1394,833]],
        example: "The pen moves the cursor but pressure sensitivity is gone. We can restore the driver and test it in the drawing app.",
        services: ["Install compatible tablet drivers.","Check pen mapping for shared profiles.","Test classroom design software after updates."]
      },
      {
        name: "Teaching display", slug: 'display', boxes: [[685,222,1077,427]],
        example: "A teacher wants to demonstrate a design to every row of the lab. We can help connect the teaching station to the display.",
        services: ["Check screen sharing and display inputs.","Test the image at the required resolution.","Plan classroom AV upgrades."]
      },
      {
        name: "Lab network rack", slug: 'rack', boxes: [[396,222,556,431]],
        example: "A whole row of computers loses its connection. We can trace shared cabling and switch ports to isolate the fault.",
        services: ["Check switch status and wired links.","Map desk connections to the network rack.","Plan ports for new workstations."]
      },
      {
        name: "Webcam", slug: 'webcam', boxes: [[153,392,268,456]],
        example: "A video lesson starts with a blank camera preview. We can test the webcam and review permissions with staff.",
        services: ["Verify the camera connection and driver.","Check app permissions against school policy.","Test the camera in the approved lesson app."]
      },
      {
        name: "Headphones", slug: 'headphones', boxes: [[1392,689,1531,806]],
        example: "A student hears a language lesson through the monitor instead of the headset. We can correct audio settings across the lab.",
        services: ["Check the default playback device.","Test ports and headsets independently.","Standardize audio settings for shared PCs."]
      },
      {
        name: "Keyboard & mouse", slug: 'input', boxes: [[2,738,430,807]],
        example: "A keyboard stops responding after a workstation change. We can check the peripherals and restore the desk setup.",
        services: ["Test input devices and USB ports.","Apply accessibility preferences for students.","Source compatible replacement peripherals."]
      },
      {
        name: "Lab Wi-Fi", slug: 'wifi', boxes: [[787,0,935,108]],
        example: "A class brings in tablets alongside the wired desktops. We can check that the wireless network supports both groups.",
        services: ["Test wireless capacity in the lab.","Check access to approved classroom resources.","Plan coverage for additional mobile devices."]
      }
    ],
    'front-office': [
      {
        name: "Visitor tablet", slug: 'tablet', boxes: [[235,568,459,797]],
        example: "The reception tablet won’t open the sign-in app. We can restore its connection and test the check-in flow with office staff.",
        services: ["Manage the tablet and approved kiosk app.","Keep software current between school days.","Coordinate app issues with the visitor system provider."]
      },
      {
        name: "Badge printer", slug: 'badges', boxes: [[646,634,827,813]],
        example: "A visitor finishes signing in, but a badge never prints. We can test the connection from the tablet to the printer.",
        services: ["Check the printer queue and connection.","Verify badge size and driver settings.","Test a sample badge with office staff."]
      },
      {
        name: "Reception computer", slug: 'desktop', boxes: [[672,356,882,533]],
        example: "A suspicious email reaches the front desk during morning check-in. We can investigate the message and help staff protect their accounts.",
        services: ["Review suspicious messages and sign-in alerts.","Manage email protection and staff permissions.","Help staff recognize phishing attempts."]
      },
      {
        name: "Office phone", slug: 'phone', boxes: [[901,424,1045,530]],
        example: "Calls reach reception but won’t transfer to a classroom. We can check the handset and coordinate with the phone provider.",
        services: ["Test extension dialing and call transfers.","Check the phone’s network connection.","Coordinate directory changes with the provider."]
      },
      {
        name: "Staff laptop", slug: 'laptop', boxes: [[1000,572,1313,819]],
        example: "A new office assistant needs a laptop ready for registration day. We can configure the device and the right level of access.",
        services: ["Enroll and protect the laptop.","Set up staff apps and approved file access.","Help staff enroll in multifactor authentication."]
      },
      {
        name: "Copier & scanner", slug: 'copier', boxes: [[39,349,249,662]],
        example: "The copier prints, but scanned forms never reach the office folder. We can check the scan destination with staff.",
        services: ["Review folder access and scanner settings.","Configure approved scan destinations.","Coordinate copier service with the print vendor."]
      },
      {
        name: "Lobby signage", slug: 'signage', boxes: [[493,149,986,351]],
        example: "Yesterday’s announcements are still on the lobby screen. We can check the display player and scheduled updates.",
        services: ["Restore connectivity to the signage service.","Verify publishing access for office staff.","Test new content before school events."]
      },
      {
        name: "Office Wi-Fi", slug: 'wifi', boxes: [[1105,0,1253,106]],
        example: "Front desk devices keep disconnecting during busy arrival times. We can assess the office network and check guest access.",
        services: ["Test coverage at reception and in the lobby.","Review separate staff and guest access.","Monitor connection issues during peak hours."]
      }
    ],
    'server-room': [
      {
        name: "Application servers", slug: 'servers', boxes: [[638,205,928,368]],
        example: "The attendance system slows down at the first bell. DHE can compare server performance with the morning sign-in rush.",
        services: ["Monitor processor, memory and disk activity.","Schedule patches around the school calendar.","Coordinate app issues with the software provider."]
      },
      {
        name: "Network switches", slug: 'switches', boxes: [[292,208,568,432]],
        example: "Several classrooms lose network access at once. We can review switch health and find the shared connection.",
        services: ["Monitor switch availability and port errors.","Back up network configurations.","Plan replacement switches and additional capacity."]
      },
      {
        name: "Storage array", slug: 'storage', boxes: [[1001,343,1285,824]],
        example: "A shared drive is nearly full as teachers upload projects. We can check growth and help the district plan more storage.",
        services: ["Monitor available space and drive health.","Review storage use with department leads.","Coordinate drive replacements and upgrades."]
      },
      {
        name: "Backup servers", slug: 'backups', boxes: [[633,680,935,846]],
        example: "A department needs yesterday’s version of a shared folder. We can locate a recovery point and check the restored files with staff.",
        services: ["Monitor backup jobs and review failures.","Maintain off-site copies of critical data.","Run scheduled recovery tests."]
      },
      {
        name: "Battery backup", slug: 'ups', boxes: [[286,709,571,933]],
        example: "A brief outage interrupts access to school files. We can review battery backup alerts and check expected runtime.",
        services: ["Monitor supported UPS devices and battery health.","Review shutdown settings with district IT.","Coordinate battery or unit replacement."]
      },
      {
        name: "Network gateway", slug: 'gateway', boxes: [[1002,220,1281,331]],
        example: "School web apps are slow across the building. We can check the connection to the internet and work with the service provider.",
        services: ["Monitor the internet connection and traffic levels.","Review gateway updates and configurations.","Coordinate outages with the carrier."]
      },
      {
        name: "Rack console", slug: 'console', boxes: [[615,378,947,645]],
        example: "A server needs attention on site after maintenance. A technician can use the rack console to check its status.",
        services: ["Coordinate on-site troubleshooting.","Verify services after a restart.","Record maintenance and follow-up work."]
      },
      {
        name: "Patch panels", slug: 'panels', boxes: [[281,457,575,634]],
        example: "The school is moving a computer lab. We can trace the existing connections and document which outlets serve each desk.",
        services: ["Map wall outlets to patch panel ports.","Test links after desks move.","Scope new wiring as a cabling project."]
      },
      {
        name: "Overhead cabling", slug: 'cabling', boxes: [[252,12,1299,113]],
        example: "A building expansion needs more network connections. We can review existing cable routes before the installation starts.",
        services: ["Document routes and available connections.","Plan copper and fiber runs with installers.","Test and label new connections at handoff."]
      },
      {
        name: "Climate sensor", slug: 'sensor', boxes: [[1399,340,1532,461]],
        example: "A rising temperature alert reaches IT after hours. For compatible systems covered by the service agreement, we can check readings and notify facilities.",
        services: ["Check sensor compatibility and monitoring coverage with the vendor.","Route alerts to the designated contacts.","Review trends after facilities service."]
      },
      {
        name: "Room cooling", slug: 'cooling', boxes: [[1335,7,1536,239]],
        example: "The server room warms up on hot afternoons. We can share equipment temperature trends with the school’s facilities team.",
        services: ["Review server temperature and fan alerts.","Help facilities identify when temperatures rise.","Coordinate IT maintenance around HVAC service."]
      }
    ],
    classroom: [
      {
        name: 'Smartboard', slug: 'smartboard', boxes: [[438,244,938,518]],
        example: 'The lesson appears on the board, but the pen won’t write. DHE can check the touch connection and recalibrate the display.',
        services: ['Troubleshoot screen sharing, sound and touch input.', 'Check display settings after computer updates.', 'Plan mounting and cabling for new boards.']
      },
      {
        name: 'Chromebooks', slug: 'chromebooks', boxes: [[212,686,465,870],[1080,684,1345,869]],
        example: 'A new student can sign in but can’t open the reading app. We can check the student’s group and app permissions.',
        services: ['Enroll and label devices before distribution.', 'Manage Google Workspace policies and updates.', 'Coordinate repairs and track loaner devices.']
      },
      {
        name: 'Teacher’s computer', slug: 'teacher-computer', boxes: [[1004,466,1239,638]],
        example: 'The teacher can’t sign in before the first bell. We can check the account and computer, then help restore access.',
        services: ['Set up staff devices and teaching apps.', 'Monitor device health and security alerts.', 'Resolve sign-in and software issues through the help desk.']
      },
      {
        name: 'Desk phone', slug: 'phone', boxes: [[1253,546,1397,642]],
        example: 'Calls to the front office keep cutting out. We can check the phone’s network connection and work with the voice provider.',
        services: ['Test the network port and power supply.', 'Check call quality and network congestion.', 'Coordinate extension changes and replacements.']
      },
      {
        name: 'Wi-Fi access point', slug: 'wifi', boxes: [[703,0,882,104]],
        example: 'Devices drop offline when the whole class signs in. We can check how many students share the access point and test coverage.',
        services: ['Investigate connection problems and outages.', 'Review wireless settings and firmware.', 'Plan additional coverage for high-use areas.']
      },
      {
        name: 'Document camera', slug: 'document-camera', boxes: [[804,519,939,626]],
        example: 'A worksheet appears blurry on the board. We can check the camera feed, focus and projection settings with the teacher.',
        services: ['Connect the camera to the teaching computer.', 'Troubleshoot USB and app permissions.', 'Test the image on the classroom display.']
      },
      {
        name: 'Classroom speakers', slug: 'speakers', boxes: [[453,141,554,243],[865,141,971,243]],
        example: 'A video plays on the board without sound. We can trace the audio from the teacher’s computer to both wall speakers.',
        services: ['Check the selected audio output and volume.', 'Test connections and diagnose sound distortion.', 'Plan replacements or classroom audio upgrades.']
      },
      {
        name: 'Printer & scanner', slug: 'printer', boxes: [[1371,382,1536,518]],
        example: 'Worksheets are stuck in the print queue. We can check the printer connection and get the jobs moving again.',
        services: ['Deploy printer settings to staff computers.', 'Resolve driver and print queue errors.', 'Configure scanning to approved staff folders.']
      },
      {
        name: 'Charging cart', slug: 'cart', boxes: [[213,449,450,676]],
        example: 'Several Chromebooks start the day with empty batteries. We can match affected devices to cart slots and isolate the cause.',
        services: ['Track devices by asset tag and cart position.', 'Check chargers, cables and battery health.', 'Coordinate warranty service and replacement parts.']
      },
      {
        name: 'Headphones', slug: 'headphones', boxes: [[71,770,212,872]],
        example: 'Students can’t hear a listening exercise. We can test the audio settings and identify worn headsets before the next session.',
        services: ['Check compatibility with student devices.', 'Troubleshoot browser and system audio.', 'Source spare headsets for testing days.']
      }
    ]
  }
  const plan = one('.school-plan')
  const zoom = one('#room-zoom')
  const tour = one('#school')
  let current = -1
  let equipment = []
  const ticket = one('#case-step'), banner=one('#case-banner'), wait=one('#room-wait')
  const story=[
    ['front-office','desktop','Attendance won’t load','At morning check-in, the receptionist reports a spinning login screen. The help desk opens a ticket.', ['Confirm which staff are affected.','Check sign-in and try another workstation.','Other sites load, but attendance is slow across the office.'],'Check the network'],
    ['server-room','switches','Is the network slow?','The technician checks the office connection to the server room.', ['Review switch status and port errors.','Compare traffic with a typical morning.','The connection looks healthy. Next, check the application.'],'Inspect the server'],
    ['server-room','servers','The morning bottleneck','A scheduled report is competing with attendance requests at the first bell.', ['Confirm the timing with the application owner.','Move the report to an agreed quieter period.','Check the server workload again.'],'Verify at reception'],
    ['front-office','desktop','Check-in is working again','The receptionist confirms that the attendance screen loads and saves entries. DHE documents the change and closes the ticket.', ['Record the cause and fix.','Schedule a check at the next morning rush.','Share the updated schedule with school IT.'],'Finish walkthrough']
  ]
  let storyIndex=-1, revision=0
  const loaded=image=>image.decode?image.decode():image.complete?(image.naturalWidth?Promise.resolve():Promise.reject()):new Promise((ok,no)=>{image.onload=ok;image.onerror=no})
  function stopStory(){
    storyIndex=-1
    banner.hidden=true
    ticket.textContent='Follow a support ticket'
    ticket.hidden=inside
  }
  ticket.onclick=()=>{
    lastTrigger=ticket
    if(++storyIndex===story.length){leave();return}
    const [slug,item,title,example,services,label]=story[storyIndex]
    const index=rooms.findIndex(r=>r.slug===slug)
    const id=inventories[slug].findIndex(d=>d.slug===item)
    const same=inside && current===index
    if(same)choose(id,null,true,true)
    else visit(index,id,false,true)
    banner.hidden=false
    ticket.hidden=false
    ticket.textContent=label
    one('#room-count').textContent='Step '+(storyIndex+1)+' of '+story.length
    showDetails({name:title,example,services})
    ticket.focus({preventScroll:true})
    if(matchMedia('(max-width:980px)').matches) one('.stage').scrollIntoView({block:'start'})
  }
  one('#case-exit').onclick=()=>leave()
  let lastTrigger
  const buttons = rooms.map((room,index)=>{
    const button=document.createElement('button')
    button.className='room'
    button.textContent=room.name
    button.setAttribute('aria-controls','room-info')
    button.style.left=(18+32*(index%3))+'%'
    button.onclick=()=>{lastTrigger=button;campus.highlight(-1);visit(index)}
    button.onpointerenter=e=>{if(e.pointerType==='mouse')campus.highlight(index)}
    button.onpointerleave=()=>campus.highlight(-1)
    button.onfocus=()=>{if(button.matches(':focus-visible'))campus.highlight(index)}
    button.onblur=()=>campus.highlight(-1)
    button.onkeydown=e=>{
      const delta={ArrowRight:1,ArrowLeft:-1,ArrowUp:-3,ArrowDown:3}[e.key]
      if(!delta)return
      e.preventDefault()
      buttons[(index+delta+rooms.length)%rooms.length].focus({preventScroll:true})
    }
    plan.append(button)
    return button
  })
  const campus=schoolModel(one('#school-model'),true)
  // Mark three representative items. Every device remains selectable in
  // the image or through the equipment menu, including repeated hardware.
  const featured={
    classroom:['smartboard','chromebooks','teacher-computer'],
    library:['checkout','tablet','circulation'],
    gym:['scoreboard','console','camera'],
    'computer-lab':['workstations','3d-printer','drawing-tablet'],
    'front-office':['tablet','desktop','laptop'],
    'server-room':['switches','storage','backups']
  }
  function roomTransform(index,scale){
    const [x,y]=campus.anchors[index]||[.5,.5]
    const offset=v=>100*Math.max(1-scale,Math.min(0,.5-v*scale))+'%'
    return 'translate('+offset(x)+','+offset(y)+') scale('+scale+')'
  }
  let returnFlight
  function overview(){
    const start=inside && motionEnabled ? getComputedStyle(plan).transform : 'none'
    revision++
    current=-1
    changeView(false)
    if(start!=='none' && plan.animate){
      returnFlight=plan.querySelector('canvas').animate(
        [{transform:start,transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],
        {duration:430,easing:'cubic-bezier(.44,0,.21,1)'})
    }
    stopStory()
    tour.classList.remove('ready','direct')
    wait.hidden=true
    one('#room-contact').dataset.context=''
  }
  const photo = one('.class-photo')
  const interior = one('.class-view')
  const picker = one('#device-list')
  const back = one('#back-school')
  const heading = one('#school-title')
  one('#room-contact').onclick = () => {
    const topic = one('#room-contact').dataset.context || 'School technology'
    location.href = localPage('contact.html') + '#school/' + encodeURIComponent(topic)
  }
  const schoolTitle = heading.textContent
  let inside = false, selected = -1, closeup = false, targetBox
  const hotspots = []
  const images = Array.from(photo.querySelectorAll('img'))
  const pct = (v, size) => (v / size * 100) + '%'
  const tip=one('#equipment-tip')
  function hideTip(){tip.hidden=true}
  function showTip(hit){
    if(closeup||interior.inert)return
    tip.textContent=hit.dataset.name
    tip.hidden=false
    const cx=hit.offsetLeft, cy=hit.offsetTop
    const w=tip.offsetWidth, h=tip.offsetHeight
    tip.style.left=Math.max(7,Math.min(photo.clientWidth-w-7,cx-w/2))+'px'
    tip.style.top=(cy>h+30 ? cy-h-23 : cy+23)+'px'
  }
  // Preserve object-sized targets where possible. Split intersecting
  // rectangles at a midpoint on their more widely separated axis.
  function layoutTargets(){
    const w=photo.clientWidth,h=photo.clientHeight
    if(!w||!h)return
    hideTip()
    const targets=hotspots.map(({hit,box:[l,t,r,b]})=>{
      const min=w<500?34:44
      const clamp=(p,end)=>Math.max(min/2+1,Math.min(end-min/2-1,p))
      const x=clamp((l+r)*w/3072,w), y=clamp((t+b)*h/2048,h)
      return {hit,x,y,dx:Math.min(Math.max(min,(r-l)*w/1536),2*x,2*(w-x)),
        dy:Math.min(Math.max(min,(b-t)*h/1024),2*y,2*(h-y))}
    })
    // On very small phones nudge close centers a few pixels before
    // splitting so that a printer cannot cover the scanner next to it.
    if(w<410){
      for(let pass=0;pass<6;pass++){
        for(const [i,a] of targets.entries()){
          for(const b of targets.slice(i+1)){
            const axis=Math.abs(a.x-b.x)>Math.abs(a.y-b.y)?'x':'y'
            const limit=axis==='x'?w:h
            if(Math.abs(a[axis]-b[axis])>=31)continue
            const [first,last]=a[axis]<b[axis]?[a,b]:[b,a]
            first[axis]=Math.max(17,Math.min(limit-48,(first[axis]+last[axis]-31)/2))
            last[axis]=first[axis]+31
          }
        }
      }
    }
    for(const [i,a] of targets.entries()){
      for(const b of targets.slice(i+1)){
        const x=Math.abs(a.x-b.x),y=Math.abs(a.y-b.y)
        if(2*x>=a.dx+b.dx+2||2*y>=a.dy+b.dy+2)continue
        const side=x>y?'dx':'dy', distance=Math.max(x,y)
        a[side]=Math.min(a[side],distance-1)
        b[side]=Math.min(b[side],distance-1)
      }
    }
    for(const {hit,x,y,dx,dy} of targets)Object.assign(hit.style,{
      width:dx+'px',height:dy+'px',left:x+'px',top:y+'px'})
  }
  new ResizeObserver(layoutTargets).observe(photo)
  function prepareRoom(room) {
    equipment = inventories[room.slug]
    const label = room.name + ' equipment'
    interior.setAttribute('aria-label',label)
    picker.setAttribute('aria-label','Choose ' + label.toLowerCase())
    picker.replaceChildren(new Option('All equipment', ''))
    const image = images.find(img => img.dataset.room === room.slug)
    if (!image.hasAttribute('src')) image.src = roomImages[room.slug]
    image.hidden = false
    photo.replaceChildren(image)
    hotspots.length = 0
    equipment.forEach((item, index) => {
      picker.add(new Option(item.name, item.slug))
      item.boxes.forEach((box, n) => {
        const hit = document.createElement('button')
        hit.className = 'device'
        if(!n && featured[room.slug].includes(item.slug))hit.classList.add('featured')
        hit.setAttribute('aria-label', item.name + (item.boxes.length === 1 ? '' : n ? ' (right)' : ' (left)'))
        hit.setAttribute('aria-controls', 'room-info')
        hit.dataset.name = item.name
        hit.onpointerenter=e=>{if(e.pointerType!=='touch')showTip(hit)}
        hit.onpointerleave=hideTip
        hit.onfocus=()=>{if(hit.matches(':focus-visible'))showTip(hit)}
        hit.onblur=hideTip
        const marker = document.createElement('span')
        marker.setAttribute('aria-hidden','true')
        hit.append(marker)
        hit.onclick = () => {
          if (closeup) return
          choose(index, box)
          if (motionEnabled && marker.animate) marker.animate([
            {transform:'scale(1)'},{transform:'scale(1.4)'},{transform:'scale(1)'}
          ], {duration:420, easing:'ease-out'})
        }
        hit.onkeydown = e => {
          const delta = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-1, ArrowDown:1}[e.key]
          if (!delta) return
          e.preventDefault()
          step(delta)
          hotspots.find(h => h.index === selected).hit.focus({preventScroll:true})
        }
        hotspots.push({hit,index,box})
        photo.append(hit)
      })
    })
    layoutTargets()
  }
  function showDetails(item) {
    one('#room-name').textContent = item.name
    one('#room-example').textContent = item.example
    one('#room-services').replaceChildren(...item.services.map(text => {
      const li = document.createElement('li')
      li.textContent = text
      return li
    }))
  }
  function frameDevice() {
    hideTip()
    const on = closeup && selected >= 0
    if (on) {
      const [l,t,r,b] = targetBox
      const scale = Math.min(3.5, 1120/(r-l), 720/(b-t))
      const move = center => pct(Math.min(0, Math.max(1-scale, .5-center*scale)),1)
      photo.style.transform = 'translate(' + move((l+r)/3072) + ',' + move((t+b)/2048) + ') scale(' + scale + ')'
    } else photo.style.transform = ''
    photo.inert = on
    interior.classList.toggle('closeup', on)
    zoom.setAttribute('aria-pressed',String(on))
    zoom.hidden = selected < 0 || storyIndex>=0
    zoom.title=zoom.querySelector('span').textContent = on ? 'Zoom out' : 'Zoom in'
  }
  function choose(index, box, update = true, guided=false) {
    if(!guided)stopStory()
    const device = equipment[index]
    selected = index
    targetBox = box || device?.boxes[0]
    if (!device) closeup = false
    picker.value = device?.slug || ''
    hotspots.forEach(h => h.hit.setAttribute('aria-pressed',String(h.index === index)))
    one('#room-count').textContent = ''
    const room = rooms[current]
    showDetails(device || {...room,name:'How DHE helps'})
    one('#room-contact').dataset.context = room.name + (device ? ' | ' + device.name : '')
    frameDevice()
    if (update) {
      history.replaceState(history.state,'','#school-' + room.slug + (device ? '-' + device.slug : ''))
    }
  }
  function changeView(open) {
    hideTip()
    inside = open
    tour.classList.toggle('overview',!open)
    tour.classList.toggle('inside',open)
    plan.inert = open
    interior.inert = true
    one('.class-tools').hidden = !open
    one('#tour-hint').hidden = open
    heading.textContent = open ? rooms[current].name : schoolTitle
    campus.highlight(-1)
    closeup = false
    zoom.hidden = true
    campus.suspend(open)
    plan.style.transform = open ? roomTransform(current,4.35) : ''
  }
  function visit(roomIndex, device = -1, fromLink = false, guided=false) {
    returnFlight?.cancel()
    const token=++revision
    current = roomIndex
    const room = rooms[current]
    const instant=fromLink||!motionEnabled||inside
    if (!fromLink) {
      const hash='#school-'+room.slug+(device<0?'':'-'+inventories[room.slug][device].slug)
      if(!inside){
        history.replaceState(null,'','#school')
        history.pushState({enteredRoom:true},'',hash)
      }else history.replaceState(history.state,'',hash)
    }
    tour.classList.remove('ready')
    tour.classList.toggle('direct',instant)
    prepareRoom(room)
    changeView(true)
    choose(device, null, false, guided)
    const image=photo.querySelector('img')
    wait.hidden=true
    const pending=setTimeout(()=>{
      if(revision===token){wait.hidden=false;wait.textContent='Loading '+room.name.toLowerCase()+'…'}
    },600)
    const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
    Promise.all([loaded(image),pause(instant?0:360)]).then(async()=>{
      clearTimeout(pending)
      if(token!==revision)return
      wait.hidden=true
      tour.classList.add('ready')
      if(!instant)await pause(290)
      if(token!==revision)return
      interior.inert=false
    }).catch(()=>{
      clearTimeout(pending)
      if(token!==revision)return
      wait.textContent='Photo unavailable. Use the equipment list above.'
      wait.hidden=false
    })
    if (!fromLink && !guided) {
      back.focus({preventScroll:true})
      if (Math.abs(tour.getBoundingClientRect().top - header.offsetHeight) > 6) tour.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  function leave() {
    const focusIndex = Math.max(0,current)
    overview()
    if (history.state?.enteredRoom) history.back()
    else history.replaceState(null,'','#school')
    ;(lastTrigger || buttons[focusIndex]).focus({preventScroll:true})
    lastTrigger=null
    if (tour.getBoundingClientRect().top < header.offsetHeight-6) {
      tour.scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  function step(delta) {
    if(!inside)return
    const base = selected < 0 && delta < 0 ? 0 : selected
    choose((base + delta + equipment.length) % equipment.length)
  }
  back.onclick = leave
  picker.onchange = () => choose(picker.selectedIndex-1)
  function readLink() {
    if (!location.hash || location.hash === '#school') { overview(); return }
    const index = rooms.findIndex(room => location.hash === '#school-' + room.slug ||
      location.hash.startsWith('#school-' + room.slug + '-'))
    if (index < 0) return
    const room = rooms[index]
    const device = inventories[room.slug].findIndex(item =>
      location.hash === '#school-' + room.slug + '-' + item.slug)
    visit(index,device,true)
    heading.focus({preventScroll:true})
    tour.scrollIntoView({block:'start',behavior:'instant'})
  }
  zoom.onclick = () => { closeup = !closeup; frameDevice() }
  tour.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || e.target === picker) return
    if(!tip.hidden){hideTip();return}
    if (inside) {
      if (closeup) {closeup = false; frameDevice()}
      else leave()
    }
  })
  overview()
  window.addEventListener('hashchange',readLink)
  readLink()
}
setupSchoolTour()
