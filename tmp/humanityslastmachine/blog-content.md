<small>
Authored by [Sourish Jasti](https://x.com/SourishJasti), [Zoey Tang](https://x.com/ZoeyTang_1007), [Intel Chen](https://x.com/intelchentwo), [Vishnu Mano](https://x.com/vishnuman0)
Design and creative direction by [Noor Alam](https://x.com/noorslens)
Supported by [RoboStrategy](https://robostrategy.co/)

Based on research including factory and company visits, interviews with industry experts, and collaboration/feedback with investors and engineers from frontier labs across the US, China, and Europe.
</small>

# **Introduction and Goals** {#introduction-and-goals}

This document is a component-level map of humanoid robotics hardware that answers 3 questions:  
(1) How the core subsystems work  
(2) Where real engineering trade-offs sit  
(3) How structurally expensive versus compressible each part of the bill of materials (BOM) is with scale.

Some subsystems are treated in greater depth where the industry bottlenecks are most acute today (i.e. actuators, screws,  bearings). Other sections will expand as more empirical BOM data and production learnings become available.

The goal is not to predict the “best” design, as builds will diverge by use case, but to provide a first-principles intuition with which to look at any humanoid design, whether a prototype or production, and quickly infer what may break, be hard to manufacture, be cheap at scale, and remain expensive.

Finally, the supply chain is treated as a study of a complex system. The U.S. and Chinese ecosystems are compared along three axes—supply chain, industrial density, and capital flow—to explain structural advantages, bottlenecks, and where we see potential for durable value capture.

## **Why Humanoids?** {#why-humanoids?}

This document takes the humanoid seriously because they represent a vision for achieving a true general-purpose robot. Understanding what makes a humanoid expensive, fragile, or difficult to manufacture builds intuition that transfers to simpler platforms.

The pitch for them is intuitive. The world was built for human bodies, so a robot shaped like a person should work in our spaces without infrastructure changes. Just drop in a robot that fits where a person used to stand.

The skeptics push back that a few years ago, Amazon's internal analysis found only 40 use cases for humanoids that couldn't be addressed by other robot types. Gartner also predicts that through 2028, fewer than 100 companies will advance humanoid proofs of concept beyond initial experimentation.

Just like how there are many types of cars today, we think there will be many form factors for robotics. Today, we see quadrupeds, cobots, industrial arms, drones, and soft robots. Over the next few years, we will see the launch of the first humanoids and the humanoid as a form factor get produced at mass scale.

# **Table of Contents**

[**Introduction and Goals	1**](#introduction-and-goals)

[Why Humanoids?	1](#why-humanoids?)

[**Skeleton	7**](#skeleton)

[Aluminum	8](#aluminum)

[Steel	8](#steel)

[Magnesium	8](#magnesium)

[Titanium	9](#titanium)

[Composites	9](#composites)

[Polymers	9](#polymers)

[**Motors	11**](#motors)

[Control and Motion	11](#control-and-motion)

[Commutation Methods	13](#commutation-methods)

[Electromagnetic Geometry	14](#electromagnetic-geometry)

[Permanent Magnet Type and Geometry	16](#permanent-magnet-type-and-geometry)

[Constraints Beyond Engineering	17](#constraints-beyond-engineering)

[Physical Construction	18](#physical-construction)

[**Reducers	21**](#reducers)

[Strain-Wave Reducer	22](#strain-wave-reducer)

[Cycloidal Reducer	23](#cycloidal-reducer)

[Planetary Reducer	24](#planetary-reducer)

[Key Evaluation Criteria	25](#key-evaluation-criteria)

[**Encoders	27**](#encoders)

[Motion	27](#motion)

[Sensing technology	27](#sensing-technology)

[Memory	29](#memory)

[Key Evaluation Criteria	29](#key-evaluation-criteria-1)

[**Screws	31**](#screws)

[Ball Screws	31](#ball-screws)

[Planetary Roller Screws	32](#planetary-roller-screws)

[ACME Screws	36](#acme-screws)

[Key Evaluation Criteria	36](#key-evaluation-criteria-2)

[**Bearings	38**](#bearings)

[Loads	38](#loads)

[Contact points	39](#contact-points)

[Ball	39](#ball)

[Roller	40](#roller)

[Needle	40](#needle)

[Thrust	41](#thrust)

[Spherical	41](#spherical)

[Crossed-Roller	42](#crossed-roller)

[**Actuators	43**](#actuators)

[Power Sources	43](#power-sources)

[Motion	46](#motion-1)

[Key Evaluation Criteria	47](#key-evaluation-criteria-3)

[**Batteries	49**](#batteries)

[Electrochemistry	50](#electrochemistry)

[Electrodes	51](#electrodes)

[Packaging	54](#packaging)

[Key Evaluation Criteria	57](#key-evaluation-criteria-4)

[**Compute	59**](#compute)

[The NVIDIA Ecosystem	59](#the-nvidia-ecosystem)

[The Tesla Ecosystem	61](#the-tesla-ecosystem)

[Key Evaluation Criteria	62](#key-evaluation-criteria-5)

[**PCBs	64**](#pcbs)

[Movement	64](#movement)

[Board Function	67](#board-function)

[Harnessing/cabling	68](#harnessing/cabling)

[Key Evaluation Criteria	68](#key-evaluation-criteria-6)

[**General Sensors	69**](#general-sensors)

[External Sensors	69](#external-sensors)

[Internal Sensors	72](#internal-sensors)

[**Tactile Sensors	77**](#tactile-sensors)

[Optical	77](#optical)

[Piezoresistive & Piezoelectric	79](#piezoresistive-&-piezoelectric)

[Capacitive	80](#capacitive)

[Magnetic	81](#magnetic)

[Key Evaluation Criteria	82](#key-evaluation-criteria-7)

[Bottlenecks	83](#bottlenecks)

[**End Effectors	84**](#end-effectors)

[Hands	84](#hands)

[Other End Effectors	88](#other-end-effectors)

[Key Evaluation Criteria	89](#key-evaluation-criteria-8)

[**Humanoid Landscape	90**](#humanoid-landscape)

[**Humanoid Supply Chain Analysis	91**](#humanoid-supply-chain-analysis)

[**Component Costs	92**](#component-costs)

[Costs Analysis	93](#costs-analysis)

[**Geopolitics	98**](#geopolitics)

[Supply Chain	98](#supply-chain)

[Industrial Density	99](#industrial-density)

[Demand	99](#demand)

[Capital Flow	100](#capital-flow)

[Predicted Winners	101](#predicted-winners)

[Other Observations	102](#other-observations)

[**Thank You’s	104**](#thank-you’s)

[**Sources	105**](#sources)

# 

# **Skeleton** {#skeleton}

***Takeaways: Aluminum builds the frame (strong, light, easy to machine); steel goes where parts grind together (gears, bearings, shafts); titanium save weight in critical spots (as does magnesium, despite fire safety issues); composites make limbs lighter; polymers handle covers and cable routing.***

The load-bearing structure of a robot is its skeleton. Rather than treating the skeleton as a single monolithic structure, it’s more useful to decompose it by structural role. Each role has a different failure mode and therefore favors different materials.

Some components exist primarily to carry the robot’s body weight and motor forces across the body. Think pelvis frames, torso structures, upper and lower leg links, and the shoulder carriers. They act like beams and columns and their job is to stay straight, resist bending, and maintain the robot’s shape with as little weight as possible.

![][image1]  
([source](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMHliJNzKwd5CBF1uZvzF7EdgQmf0YEEx9jw&s))

Other components live directly around actuators and bearings. Motor mounts, gearbox housings, bearing seats, and joint brackets experience very high local stresses. They take focused hits of force, often switching direction, while the joint is always making tiny movements.

Designers use rigid, heat‑stable materials, very tight fits, and secure connections so nothing comes loose under the types of loads experienced in the real world. In mobile robots, though, they also work hard to cut weight and place mass carefully so joints stay responsive and energy‑efficient.

Then there is everything else: covers, shells, cable guides, sensor mounts, and enclosures. These parts shape the robot’s body and protect internals, but rarely determine whether it can stand or walk. Their constraints are cost, manufacturability, impact resistance, and ease of servicing.

Once you frame the skeleton as a set of load paths rather than a collection of parts, material choice becomes much clearer.


## **Aluminum** {#aluminum}

Aluminum is the practical choice for humanoid frames. It offers the ideal balance of machinability and high strength/weight ratio, which is essential for keeping limb inertia in check. The real advantage is the ability to engineer stiffness by using clever shapes like ribs and hollow sections to gain strength without adding bulk. Because aluminum can be sensitive to cracking over time, we use both round internal corners to distribute stress more evenly across the material and steel inserts to reinforce any threaded holes. This combination makes it the most reliable material for building structural housings (the casing that contains and protects internal components like motors or electronics) at scale.

## **Steel** {#steel}

Steel is reserved for high-wear areas like shafts, gears, pins, fasteners, and bearings. These components face concentrated loads, constant friction which wears down the surface, and repeated high cycle (back-and-forth) motion which creates cracks inside softer metals. In these high-stress zones, steel can bend slightly again and again effectively forever without failing, unlike aluminum, making the extra mass a necessary trade-off for durability over millions of cycles.

With both aluminum and steel, CNC machining, forging, and stamping are commonly used for high-volume production.

## **Magnesium** {#magnesium}

Magnesium is the lightest structural metal (roughly 35% lighter than aluminum) making it attractive for humanoid limbs where every gram saved reduces motor workload and power consumption. The traditional challenge has been fire safety because molten magnesium ignites on contact with air. Thixomolding may alleviate this by processing magnesium in a semi-solid state (never fully liquid), enabling thin-walled, complex parts with significantly reduced fire risk. 

The bottleneck is supply chain concentration, as China produces 85-90% of global magnesium and is rapidly scaling thixomolding capacity, while very few Western facilities have invested in the specialized equipment.

## **Titanium** {#titanium}

Titanium is a high-performance, niche material. It provides steel-level strength at a significantly lower weight, making it ideal for joint carriers and critical hardpoints. In these areas, saving even a small amount of mass has a massive downstream impact, allowing for smaller actuators and better energy efficiency.

While titanium is ironically well-suited for metal 3D printing due to its low thermal distortion, it is notoriously difficult to machine and prone to galling– when two metals stick and tear each instead of sliding smoothly.

## **Composites** {#composites}

Composites like carbon fiber, Kevlar, and e-glass deliver much higher strength than metal for the same weight, which makes limbs lighter and use less power to move. However, composites are anisotropic (strong only in the direction of the fibers) and sensitive to impact. They are also notoriously difficult to join to metal frames without creating weak points – this is due to dielectric corrosion, where different materials in contact create a weak electrical current that eats away at the joint, a concern that also applies when mixing metals like steel and aluminum as well.

Because composites require complex forming processes and are hard to repair, they're used specifically for longer limb segments where keeping weight low while maintaining strength matters most.

## **Polymers** {#polymers}

Engineering polymers are used to shape the outer body, route cables, and protect sensitive sensors. Because they are naturally compliant, they’re excellent for damping vibrations that could otherwise interfere with electronics.

Polymers are often chosen because they're easy and cheap to manufacture into complex shapes (via injection molding, CNC machining, or 3D printing). Glass-filled nylon, for example, is commonly used for structural parts, bearings, and transmission components because it offers aluminum-like strength. Delrin appears frequently in low-volume robot parts like internal brackets, mounts, and linkages because it's strong and much easier to form than metal.

# **Motors** {#motors}

***Takeaways: Humanoids primarily use sensor-based, permanent-magnet brushless DC servo motors (often in an outrunner geometry) because real-time feedback about position and torque. That's a mouthful. It's used because "nothing else works." Coreless motors are used for dexterous hands that require smooth and delicate movement achieved from removing the iron core.***

A motor converts electrical energy into rotation (torque). On its own, it just spins. Everything that makes that spin useful (precision, torque, safety, and intelligence) comes from the systems wrapped around it (gearboxes, sensors, and control electronics). A motor is usually installed on the joint of the humanoid to control motion. The higher degrees-of-freedom, the more motors used. 

For humanoid robotics today, the vast majority of joint actuators are permanent-magnet, electronically commutated DC servo motors (if you don’t know what that means yet, don’t worry). While many other types of electrical machines exist, this section focuses on motors relevant to precise, force-controlled robotic motion.

Stepper motors, simpler AC, and magnet-free machines (common in fans, pumps, and appliances) are discussed briefly for context but are rarely used in humanoid joints.

## 

## **Control and Motion** {#control-and-motion}

A motor by itself does not “know” where it is or where it should go. It only produces rotation when electrical power is applied. What turns that raw rotation into purposeful motion like lifting an arm, holding a pose, or resisting a push is the control system built around the motor.

To understand motors used in humanoid robots, it is helpful to first understand how motion is controlled.

### **Servo Motors**

“Servo” comes from the Latin *servus*, meaning servant. It “serves” commands, meaning it moves where it’s told, measures what happened, and uses feedback to regulate position, speed, or torque. Technically, it just means the motor has an encoder, which is a sensor for motion (covered more in details in a later section).

The robot is constantly checking where the motor precisely is and adjusts in real time. For example, if you want a robot arm to reach a specific angle (like 67.67° \- read aloud as six seven point six seven), hold that position, and resist being pushed, you need a servo motor.  
![][image2]  
([source](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvCFD25edYoyWsggm4mcVkwSie6gihjXp87w&s))  
*Companies*: *Produced* *in-house in ABB, FANUC, KUKA, Yaskawa. Panasonic, Bosch, Siemens,*  *Robotis*

### **Stepper Motors**

Stepper motors are almost never used in typical robotics and are usually found in 3D printers or CNC machines.

"Stepper" means the motor will move in steps. The motor has many magnetic poles, often 50-100, that act like detents (physical notches that naturally "click" into place) creating discrete stopping positions. Each electrical pulse advances the motor by a known increment (e.g. 30°), allowing predictable motion without needing sensors.

For example, let’s say you’re designing a low-cost robot that moves a camera rail back and forth at predictable increments. A stepper motor works because you can “count steps” to infer position, but if it skips steps under load, you won’t know.

![Stepper Motor Basics][image3]  
([source](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ37L27a0kPn_M0MKnRhWo47d4MVAoDdCTow&s))

Within servo motors, several key design choices strongly influence performance and suitability for humanoid robots, including: 

* What is the commutation method (sensor, sensor-less, mechanical)  
* What is the geometry of the electromagnet (in-runner vs out-runner, axial vs radial vs transverse flux, etc)  
* What is the permanent magnet configuration (type/geometry) 

## **Commutation Methods** {#commutation-methods}

A motor creates magnetic attraction between its spinning (rotor) and stationary (stator) parts. If you energize the electromagnets once and leave them alone, the rotor snaps to one position and stops. To keep it spinning, the motor must flip its magnetic poles at precisely the right moments.

Commutation is how the motor decides when to push. Get the timing right, and motion is smooth. Get it wrong, and the motor stutters, vibrates, or stalls. This matters especially for humanoid joints, which often move slowly and must hold positions precisely. At low speeds, even small timing errors become noticeable.

### **Mechanical Commutation**

Mechanical commutation switches magnetic forces using metal brushes slide against a rotating ring inside the motor. The problem is that metal scraping against metal creates friction, wear, and electrical noise. Brushes grind down and eventually need replacement. For humanoid robots, where joints must operate quietly and survive millions of cycles without maintenance, mechanical commutation is rarely used.

![][image4]

([source](https://www.motioncontroltips.com/wp-content/uploads/2016/01/DC-Motor-Diagram.gif))

### **Sensor-Based Electronic Commutation**

Sensor-based electronic commutation embed small sensors (usually Hall effect sensors) that detect the rotor's magnetic field and report its position. The electronics read these sensors and switch at precisely the right moment. Because the sensors work regardless of speed, this approach produces smooth motion even when joints are moving slowly or holding still. For these reasons, it is the dominant commutation method in humanoid robot joints.

![][image5]

([source](https://www.haydonkerkpittman.com/-/media/ametekhaydonkerk/images/white-papers/connecting-brushless-dc-motors-to-electronic-controllers/figure_1.jpg?revision=f42d675f-a2b8-4595-bed1-bb346acf9d9c&la=en&hash=B218C5568753B22608151E04ED9DD172))

### **Sensorless Electronic Commutation**

Sensorless electronic commutation infers position from electrical signals. When a motor spins, its coils generate a voltage that varies with rotor position. By reading this signal, the electronics can estimate where the rotor is without dedicated sensors. While this reduces hardware complexity, it performs poorly at low speeds and from rest. Because humanoid joints frequently operate under these conditions, sensorless methods are generally less suitable.

## **Electromagnetic Geometry** {#electromagnetic-geometry}

A motor generates motion by repeatedly pushing on a rotating body. Electromagnetic geometry defines where this pushing happens. 

### **Inrunner and Outrunner**

The first major geometry choice is whether the rotating body (rotor) sits inside or outside the stationary part.

You can build intuition here by thinking of opening a door: pushing near the hinge requires enormous force, while pushing near the handle moves it easily. The same physics applies inside a motor. Pushing farther from the center of rotation produces more torque for the same magnetic force. Pushing closer to the center favors speed over torque.

In an inrunner motor, the rotating body is located at the center, with magnetic forces applied from the outside.

In an outrunner motor, the rotating body surrounds the stator, and magnetic forces are applied farther from the center of rotation

![][image6]

([source](https://www.ato.com/differences-between-outrunner-and-inrunner-brushless-motors?srsltid=AfmBOorSuPceZGs1OVO2ln2GeL9jxkB8VNgUoK5sTHsBBC6QirMn8fxu))

Applying force closer to the center favors high rotational speed.  
Applying force farther from the center favors higher torque.

Because humanoid joints prioritize torque and controllable motion over high speed, outrunner geometries are commonly favored in humanoid actuators.

### **Radial vs. Axial vs. Transverse Flux**

This section covers which direction the magnetic forces point.

![][image7]

([source](https://www.emobility-engineering.com/content/uploads/2021/05/Magnax_Axial_Fluxmotors_Motor_Charging_Power_Electronics_Power_Managament_Materials.jpg-2-1024x637.jpg))

In radial-flux motors, forces push outward from the center. This produces a cylindrical shape. Radial-flux is the mature, well-understood design, and thus has scalable manufacturing and dominates humanoid joints today.

**Axial-flux motors** shift magnetic forces along the shaft, enabling flatter motor shapes and higher torque density in constrained spaces. These properties make axial-flux designs attractive for selected humanoid joints where axial length is limited, although thermal and manufacturing challenges remain.

**Transverse-flux motors** route forces through more complex paths. They can theoretically achieve very high torque at low speeds, but their structural complexity and limited industrial maturity have so far restricted their use in humanoid robots.

![][image8]

([source](https://www.leili-motor.net/wp-content/uploads/2025/09/AFM-vs-Radial-Flux-vs-Transverse-Flux.jpg))

## 

## **Permanent Magnet Type and Geometry** {#permanent-magnet-type-and-geometry}

A motor uses permanent magnets to create the magnetic field that produces force. These magnets create strong magnetic fields without requiring additional electrical power, allowing motors to produce high torque in a compact size.

The type of magnet determines how strong this field is. The geometry of the magnet determines how this field is applied.

### **Magnet Type**

Humanoid actuators use the strongest permanent magnets available, typically neodymium-based rare-earth magnets. Magnet strength directly determines how small a motor can be for a given torque output. A weak magnet forces you to build a larger motor to generate the same force. In a humanoid, where every gram at the joint multiplies into torque demands upstream, that size penalty is unacceptable.

The tradeoffs are cost, supply chain exposure, and thermal sensitivity, as stronger magnets tend to lose performance at high temperatures. 

### **Magnet Geometry**

Magnet geometry describes how magnets are shaped and positioned within the motor \-either mounted on the surface of the rotor or embedded inside it.

Surface-mounted magnets (SPMs) produce a cleaner, more predictable magnetic field, which translates to smoother torque with less ripple. Embedded magnets (IPMs) can achieve higher peak power and efficiency at high speeds, but introduce more complexity in control and manufacturing.

![][image9]

([source](https://us.aspina-group.com/en/learning-zone/columns/img/img-columns-026-02.png))

For humanoid joints, where smooth force output and predictable behavior matter more than raw speed, surface-mounted designs are the more common choice.

## **Constraints Beyond Engineering** {#constraints-beyond-engineering}

While permanent magnets enable high-performance motors, they also introduce practical challenges. The strongest magnets depend on materials (like neodymium) that are mined and processed in only a few regions of the world. This creates [Chinese supply-chain dependencies](https://www.npr.org/2025/07/23/nx-s1-5475137/china-rare-earth-elements) and manufacturing risks; though the US government has made direct investments/loans to companies like MP Materials. 

As a result, building advanced robotic motors is not only an engineering challenge, but also a materials and manufacturing problem.

## **Physical Construction**  {#physical-construction}

The discussion so far focuses on motors used in humanoid joints, where torque, efficiency, and structural integration dominate design choices.

Dexterous hands operate under different constraints.

Hand actuators must be extremely small, respond quickly, and add as little inertia as possible to moving fingers. They must also allow compliant motion and backdriving during contact.

These requirements push motor design toward a different region of the same design space, favoring minimal internal mass and smooth force generation over raw torque.

As a result, coreless motors are commonly used in dexterous humanoid hands.

### **Core**

A standard motor has two main parts: a magnet that stays still, and a coil of copper wire that spins inside it. When electricity flows through the copper, it creates its own magnetic field, which pushes against