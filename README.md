# 💻 Project & Portfolio II

# MyGarage: WDP2 Portfolio Project

### Emmanuel Bynum

🆔 &nbsp; 0005515551

📪 &nbsp; enbynum@student.fullsail.edu

![Web Development](https://img.shields.io/badge/Degree-Web%20Development-orange?logo=gnometerminal)
<br>
![Project & Portfolio II](https://img.shields.io/badge/Class-Project%20and%20Portfolio%20II-orange?logo=react)

<br>

## 📢 &nbsp; Milestone Check-Ins

Each week I will summarize my milestone activity and progress by writing a stand-up. A stand-up is meant to be a succinct update on how things are going.  
Use the prompts below as a guide on what to write about.  
For each Milestone #2-4, you should use all 4 icons.

⚙️ Overview - What I worked on this past week
<br>
🌵 Challenges - What problems did I have & how I'm addressing them
<br>
🏆 Accomplishments - What is something I "leveled up" on this week
<br>
🔮 Next Steps - What I plan to prioritize and do next

<br>

### Milestone 1

For this milestone you will have created a wireframe prototype in Figma.  
Post your link here, so you have easy access to it.

- [Figma Link](https://www.figma.com/design/3DSE6LENrbFVGbFvi7PL65/Month-12---Project-and-Portfolio?node-id=27-172&t=IAXBAfr3aBmuYcBA-1)

<br>

### Milestone 2

⚙️ Overview - This week, I began developing MyGarage, a web application that allows vehicle owners to manage their vehicles, maintenance history, maintenance schedules, and safety notices. I organized the project as a monorepo with separate client and server applications and a shared directory for Zod schemas. I focused on building the React frontend using TypeScript and shadcn/ui. I created the Dashboard, User Settings, Vehicle Search, and Vehicle Specifications pages, along with authentication and registration pages.

🌵 Challenges - One of my main challenges was misunderstanding the expectations for the initial prototype. I originally created low-fidelity wireframes rather than a more developed prototype using my chosen design system. I have been addressing this by developing the application views using shadcn/ui components while maintaining the layouts I originally planned.

🏆 Accomplishments - I established a consistent application layout and developed the four required views. I also established a monorepo structure that allows the client and server to share validation schemas rather than maintain separate definitions.

🔮 Next Steps - My next priority is to make the application functional. I plan to develop the Express backend, integrate MongoDB for persistent data, implement authentication, and connect to the NHTSA APIs for vehicle information and safety data. I also plan to implement maintenance history and scheduling functionality and research whether maintenance intervals can be obtained from an external source.

<br>

Please discuss the following:

#### Page #1

- Name: Dashboard
- Purpose: Provides users with an overview of their garage, including owned vehicles, maintenance history, and safety notices.

#### Page #2

- Name: User Settings
- Purpose: Allows users to manage their account information, including their username, password, and profile details.

#### Page #3

- Name: Vehicle Search
- Purpose: Allows users to search for vehicles by VIN or by year, make, and model. The planned functionality will allow users to add vehicles to their garage.

#### Page #4

- Name: Vehicle Specifications
- Purpose: Displays information about a selected vehicle, such as its year, make, and model. This view will eventually display additional vehicle specifications obtained through the NHTSA API.

#### Remember that creating a project board, issues, and milestones is 50% of your grade!

If you are having trouble, contact your instructor ASAP, you might need to be part of the ePortoflio group to have better access.

<br>

### Milestone 3

⚙️ Overview - This week, I focused on implementing the functionality of MyGarage and connecting the frontend to the backend. I completed authentication and registration, implemented protected routes, integrated MongoDB Atlas for persistent data, and integrated the CarsXE API for vehicle searches and specifications.

The Dashboard now displays the vehicles in a user's garage and their collective maintenance history. The Vehicle Search page allows users to search by VIN or by year, make, and model. I also implemented functionality for adding vehicles to a user's garage and changing their username through the Settings page. The Vehicle Details page displays specifications and maintenance history for a selected vehicle.

🌵 Challenges - Time management continues to be one of my biggest challenges. Balancing work, school, family, and military obligations has limited the amount of time I can dedicate to development. Although I believe I made good progress this week, I was unable to complete every feature I originally intended to implement. There are also portions of the codebase that could benefit from better organization and more concise implementations.

🏆 Accomplishments - One of my biggest accomplishments this week was maintaining runtime validation throughout most of the application. I developed shared Zod schemas for form inputs, API inputs, and API outputs, allowing me to maintain consistent data structures between the frontend and backend.

I also developed a custom hook and a composite form component around React Hook Form to simplify form implementations while maintaining type safety and runtime validation. Although there are still areas where validation is missing or could be improved, I am satisfied with how extensively I was able to incorporate it throughout the application.

🔮 Next Steps - During the final milestone, I plan to refactor portions of the codebase to improve its structure, readability, and maintainability. I also want to identify opportunities to make my code more concise without sacrificing functionality, type safety, or runtime validation. Additionally, I plan to implement maintenance scheduling, complete the remaining smaller features, and address gaps in runtime validation.

<br>

Please discuss the following:

#### API - [CarsXE API](https://carsxe.com)

##### Reason I chose this API:

I chose CarsXE because it provides vehicle information that directly supports the functionality of MyGarage. Its API allows users to retrieve vehicle specifications using a VIN or search for vehicles and their available trims using a year, make, and model. This allows me to provide detailed vehicle information without having to independently maintain a database of vehicle specifications.

##### Where and how it is used:

The application utilizes the free tier of the CarsXE API. Requests to the API are handled through the Express backend using Axios. When a user searches by VIN, the application displays a page containing the vehicle's specifications. When a user searches by year, make, and model, the application displays a list of matching vehicles and their trims.

##### Relevant files:

- apps/server/src/routes/vehicles.ts
- packages/shared/schemas/vehicles/carsxe.ts
- apps/client/src/pages/search/SearchPage.tsx
- apps/client/src/pages/details/VehicleSpecPage.tsx

#### 1st Library - [Zod](https://zod.dev)

Library Tutorial: I did not complete the Exercise 01 tutorial assignment.

##### Reason I chose this library:

I chose Zod because TypeScript provides static type checking but does not provide runtime validation. Since my application exchanges data between the frontend, backend, database, and an external API, I wanted to maintain consistent data structures and validate data at runtime.

Zod also allows me to infer TypeScript types directly from schemas, reducing the need to maintain separate type definitions and validation logic.

##### Where and how it is used:

I established a shared package within the monorepo containing Zod schemas that are accessible to both the frontend and backend. These schemas are used to validate form inputs, API inputs, and API outputs. Sharing these schemas reduces the duplication of validation logic and helps maintain consistency throughout the application.

On the frontend, I also integrated Zod with React Hook Form through a custom hook that provides type-safe form initialization, submission handling, and error handling based on the supplied schema.

##### Relevant files and directories:

- packages/shared/schemas/
- packages/shared/schemas/utils/error-parser.ts
- apps/client/src/components/form/useFormHook.ts

#### 2nd Library - [React Hook Form](https://react-hook-form.com)

##### Reason I chose this library:

I chose React Hook Form to simplify form state management, validation, submission handling, and error handling. Its integration with Zod allows me to utilize the shared schemas while maintaining type safety throughout my form implementations.

I also wanted to establish a consistent and reusable approach to developing forms rather than repeatedly implementing the same logic for each form.

##### Where and how it is used:

I developed two reusable abstractions around React Hook Form:

- useFormHook - A custom hook that integrates Zod validation with React Hook Form's useForm hook while providing type-safe onSubmit and onError handlers based on the supplied schema.
- Form - A composite component that utilizes React Hook Form's useFormContext hook to simplify form and input handling. This allows individual components to access the form context without requiring form-related properties to be passed explicitly to each component.

These abstractions reduce repetitive code and provide a consistent approach to implementing forms throughout the application.

##### Relevant files:

- apps/client/src/components/form/useFormHook.ts
- apps/client/src/components/form/form.tsx
- apps/client/src/pages/authentication/AuthPage.tsx
- apps/client/src/pages/authentication/register/AuthRegistrationPage.tsx
- apps/client/src/pages/settings/SettingsPage.tsx
- apps/client/src/pages/search/SearchPage.tsx

#### Persistent Data - [MongoDB Atlas](https://www.mongodb.com/products/platform)

##### Reason I chose this database:

I chose MongoDB because its document-oriented data structure works well with the data structures used throughout my application. I also have previous experience working with MongoDB and its Node.js library. Using MongoDB Atlas allows me to utilize a remotely hosted database rather than requiring a locally installed database server.

##### Where and how it is used:

MongoDB Atlas is used to persist user accounts, garage vehicles, and maintenance records. Database operations are performed through the Express backend using the MongoDB Node.js library.
During registration, user account information is stored in the database and later retrieved during authentication. Protected backend routes verify authentication before performing their respective operations.

The Dashboard retrieves persistent data to display the user's garage vehicles and their collective maintenance history. The Vehicle Details page retrieves maintenance history associated with a selected vehicle. The Settings page also allows users to make persistent changes to their data by changing their username or adding a vehicle to their garage.

##### Relevant files:

- apps/server/src/database/index.ts
- apps/server/src/database/app.ts
- apps/server/src/database/auth.ts
- apps/server/src/middleware/authenticate.ts
- apps/server/src/routes/authenticate.ts
- apps/server/src/routes/settings.ts
- apps/server/src/routes/dashboard.ts
- apps/server/src/routes/maintenance.ts

<br>

### Milestone 4

⚙️ Overview - During the final milestone, I primarily focused on refining the existing functionality of MyGarage. I refactored most of the server-side functionality, revised schema validation, and addressed several issues with my custom form hook. I also made improvements to the user experience by adding empty states to tables with instructions and relevant links, as well as providing hints for certain form inputs.

🌵 Challenges - Time management continued to be my biggest challenge throughout this project. I was unable to dedicate enough time to complete all of the functionality I originally intended to implement or record the required project overview video. These time constraints also resulted in a late submission. Maintenance scheduling remains unimplemented, and users are currently unable to remove data they have submitted. Although I made improvements to the existing functionality, the application is not as complete as I would have liked.

🏆 Accomplishments - Although I am not entirely satisfied with the amount of progress I made during this milestone, I was able to refactor much of the backend, improve schema validation, and resolve issues with my reusable form hook. I also gained additional experience developing a full-stack application while maintaining type safety and runtime validation across multiple technologies. This project helped me better understand the importance of establishing a maintainable application structure early in development.

🔮 Next Steps - Now that the course is over, I would like to revisit MyGarage as a personal project. Rather than continuing with the current implementation, I would prefer to rebuild the application using SvelteKit and TypeScript. Without the time constraints of the course, I would be able to dedicate more time to planning the application architecture, implementing all of the intended functionality, and refining the overall user experience.

Please discuss the following:

#### Changes

Since Milestone 3, I have made several changes to improve the maintainability, reliability, and usability of the application.

- Refactored most of the server-side functionality to improve code organization and maintainability.
- Revised schema validation throughout the application.
- Addressed issues with the custom useFormHook implementation.
- Added empty states to tables that provide users with instructions and links to relevant pages.
- Added hints to certain form inputs to provide additional guidance.

Although the existing functionality has been refined, maintenance scheduling and the ability to remove submitted data remain unimplemented. These are features I would like to address when revisiting the application in the future.

#### Styling

I continued using shadcn/ui to maintain a consistent appearance throughout the application. My approach to styling primarily focused on usability and consistency rather than visual complexity.

During the final milestone, I placed additional emphasis on providing users with guidance when interacting with the application. Rather than displaying empty tables without context, I implemented empty states that explain why no data is being displayed and provide links or instructions to help users proceed. I also added hints to certain form inputs to better communicate what information is expected.

#### Link To Overview Video

Due to time constraints, I was unable to record and submit the project overview video.

<br>
<br>
<hr/>

# Project Overview

### Your project will use the MERN Tech Stack and must include the following:

- A Git Repo, with a master, dev, and milestone branches
- Readme File that explains your project and tracks your milestones
- A React Front End
- React Routing with _at least_ 4 different views/pages
  - Dashboard/Main
  - User/Settings
  - Search
  - Detail Page
- Node/Express Backend
- A Mongo DB Element OR Local Storage for persistent data
- Connect to at least 1 free API
- The project must use at least 2 different libraries, not including React itself
  - One of these libraries you will create a tutorial for in Exercise 01
- It should look visually appealing and must be easy for the end-user to use and understand. You may use Tailwind or any other front-end library/framework.

**Milestone #1 (Due: Monday of Week 2)**

- Decide on your topic and theme for your project.
  - Check out the Free API sites for some ideas of an API that you can utilize
    - [Apipheny](https://apipheny.io/free-api/)
    - [Mixed Analytics](https://mixedanalytics.com/blog/list-actually-free-open-no-auth-needed-apis/)
    - [I Am Sajan](https://iamsajan.com/free-api-without-an-api-key/)
- Functional Spec that explains the scope of the work and the deadlines that must be met.
- Create a Wireframe Prototype in Figma that will help non-tech people understand your idea.
  - Keep in mind that a lot of your bosses will need only high-level concepts and will not be concerned with the actual code. The code is your job.

**Milestone #2 **(Due: Monday of Week 3)\*\*\*\*

- Create your Git Repo using the provided link, which will clone over a blank repo.
- Start to code your project.
  - I will not give you a step-by-step guide for this.
  - At this point, you must use your skills and build it out yourself.
- Along the way, if you get stuck, you may reach out to the lab assistants, but remember this is YOUR portfolio project, and troubleshooting your own code is a part of this process.
- By Milestone #2, I am going to be checking that you have a React app that can compile without error and that you have your navigation up and running.

**Milestone #3 **(Due: Monday of Week 4)\*\*\*\*

- By this point, you should have a functional prototype of your project. It might not look pretty yet, but that is what the final week is for.
- Your Git Repo should have a number of significant commits pushed to it.

**Milestone #4 **(Due: Sunday of Week 4)\*\*\*\*

- Your completed project will be due.
- You must create a (3 to 10) minute long video that goes through your project, what you did this month, and the technologies that you used to get it working.
  - Remember it is your job to sell your work and really show it off.
