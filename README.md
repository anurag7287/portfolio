# Anurag Ranjan | Mechanical Engineer

## Preview

Extract the ZIP and open `index.html` in a modern browser. Keep the pages, scripts, styles and assets together. The bundled 3D models work offline. You can pause the automatic motion using the circular button at the bottom right of the opening screen.

## Publish with GitHub Pages

1. Open [your portfolio repository](https://github.com/anurag7287/portfolio). Confirm you want the email and other information shown on the site to be public.
2. Choose **Add file → Upload files**. Drag in the extracted files and the entire `assets` folder. Make sure `index.html` sits at the top level. If you want to keep your current repository description, leave out this README.
3. Commit to the `main` branch. Open **Settings → Pages**. Under **Source**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
4. Use the URL shown in Pages to check the published result. Leave the existing domain settings alone until you are ready to switch the live site.

[GitHub Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Edit content

- Edit `projects.js` for project titles, categories, project notes, skills, education, contact details and certificates. Edit `app.js` for the introductory text and trainer experience. Edit `index.html` for navigation and page metadata.
- The homepage skills cards use real portfolio images and link to the corresponding projects. Edit the skill groups, images, short descriptions and individual tool labels in the `skills` array in `projects.js`. The floating images, perspective tilt and responsive layout are defined in `home-skills.css` and `home-skills.js`. The small letter marks are custom software identifiers. The technical documentation card uses a generated illustrative image of an AI-assisted workspace, not a photograph of the portfolio owner’s work.
- Place your own project screenshots inside `assets`. In the matching project entry, replace `images:[]` with `images:[{src:"assets/example.webp",alt:"Side view of the assembly"}]`. Use an existing project entry as a guide.
- The Certifications page uses the four original uploaded certificate scans stored in `assets`. Edit the certificate entries in `projects.js`, including title, issuer, issue date, description, image and its pixel dimensions. The gallery and zoom viewer are implemented in `certificates.js` and `certificates.css`.
- Before publishing the site to a public repository or host, review the certificate scans for information you want to keep private. The Creo certificate includes a parent’s name and student registration number. All scans are unchanged from the provided originals.
- The CAD gallery uses the original Creo images of the tool holder, impeller and flanged housing. Each entry has a short summary and two interactive markers. To change an annotation, edit its title and description in the project's `points` array in `projects.js`. The pair in `at` gives its horizontal and vertical positions in the original image, in pixels from the top left.
- The CAD gallery frames the models using CSS. The full original screenshots open in the image viewer. If you replace an original, update `size` with its width and height and `crop` with the left, top, width and height of the area to display. Check the marker positions after changing the crop.
- The interactive 3D models are illustrations based on the screenshots. Use the original CAD files for dimensions.
- The Data Projects gallery shows the original Excel and Power BI screenshots in `assets`. Each **Explore dashboard** link opens an interactive web version that works offline. Use **View original** to see the full screenshot. Edit project summaries and findings in `projects.js`.
- The filters and charts use grouped data in `sales-values.js`. Each Excel row groups orders by month, region, product and segment, followed by revenue, cost, units and order count. Each Power BI row groups transactions by month, state, product, sales channel and payment method, followed by sales in rupees, units and transaction count. Month numbers index the labels in each report. Power BI combines the two Septembers as in the original report.
- Edit the dashboard layout and behaviour in `sales.js` and its styling in `sales.css`. The site excludes the original workbooks, Power BI file, customer names and transaction IDs. Anyone with access to the deployed site can read the grouped data in the JavaScript file.
- The College Projects gallery and the e-rickshaw project page are defined in `college.js` and styled in `college.css`. Edit the project summary and workflow steps in `projects.js`. The vehicle is an interactive 3D concept based on the project description. Play the build or select a stage to see the chassis, mounting points, component assembly and complete vehicle. The model and component details are illustrative.
- Keep the two font licence files alongside the bundled web fonts.
