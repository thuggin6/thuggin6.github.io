const form = document.getElementById('mainForm');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const placeholderText = document.getElementById('placeholderText');
const courseRowsContainer = document.getElementById('courseRowsContainer');
const addRowBtn = document.getElementById('addRowBtn');
const removeRowBtn = document.getElementById('removeRowBtn');
const outputDiv = document.getElementById('output');


//let rowCount = 1;

// Preview image when selected in Fieldset 2
imageInput.addEventListener('change', function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      imagePreview.src = e.target.result;
      imagePreview.style.display = 'block';
      placeholderText.style.display = 'none';
    };
    reader.readAsDataURL(file);
  }
});

// Add a new row of 4 horizontal inputs with unique IDs in Fieldset 4
addRowBtn.addEventListener('click', function () {
  let newRow = courseRowsContainer.children.length + 1;
  newRow = document.createElement('div');
  newRow.className = 'horizontal-row';
  newRow.id = `courseRow${newRow}`;

  newRow.innerHTML = `
    <div class="col">
      <label for="courseCode${newRow}">Course Code</label>
      <input type="text" id="courseCode${newRow}">
    </div>
    <div class="col">
      <label for="courseName${newRow}">Course Name</label>
      <input type="text" id="courseName${newRow}">
    </div>
    <div class="col">
      <label for="reason${newRow}">Why take</label>
      <input type="text" id="reason${newRow}">
    </div>
  `;

  courseRowsContainer.appendChild(newRow);
});
//standalone function to add a row

// Remove the last added row in Fieldset 4 (keeps at least 1 row)
removeRowBtn.addEventListener('click', function () {
  if (courseRowsContainer.children.length > 1) {
    courseRowsContainer.lastElementChild.remove();
  }
});

// Handle Form Submission
form.addEventListener('submit', function (e) {
  e.preventDefault();
 

  // Gather Fieldset 1 values
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const animal = document.getElementById('animal').value;

  // Gather text area information
  const introText = document.getElementById('introtext').value;
  const classContract = document.getElementById('contract').value;

  // Gather Fieldset 2 values
  const caption = document.getElementById('caption').value;
  const imgSrc = imagePreview.style.display === 'block' ? imagePreview.src : '';
  const exactSRC = imagePreview.getAttribute('src');
  const alttext = document.getElementById('altimgtext').value;

  // Gather Fieldset 3 values
  const personal = document.getElementById('textarea1').value;
  const professional = document.getElementById('textarea2').value;
  const academic = document.getElementById('textarea3').value;
  const primaryComp = document.getElementById('textarea4').value;
  const primaryLoc = document.getElementById('textarea5').value;
  const altComp = document.getElementById('textarea6').value;

  // Gather Fieldset 4 values into bullet list items
  let rowCount = courseRowsContainer.children.length;
  let coursesListHTML = '<ol>';
  for (let i = 1; i <= rowCount; i++) {
    const code = document.getElementById(`courseCode${i}`).value;
    const name = document.getElementById(`courseName${i}`).value;
    const reason = document.getElementById(`reason${i}`).value;

    if (code || name || reason) {
      coursesListHTML += `<li><strong>${code}</strong> - ${name}  ${reason})</li>`;
    }
  }
  coursesListHTML += '</ol>';

  // Gather Fieldset 5 values
  const quote1 = document.getElementById('quote1').value;
  const quoteAuthor = document.getElementById('quoteauthor').value;

  // Output values below the form
  outputDiv.innerHTML = `
    <h6 class="label">${firstName} ${lastName}  | ${animal}</h6>
    <figure><dl><dt><img src="${exactSRC}" alt="${alttext}" style="max-width: 200px;"><dd>${caption}</dd></dl></figure>
    <p>My Name is ${firstName}. ${introText} Click here to view  <a href="${classContract}">contract</a></p>  
    <ul>
    <li><strong>Personal Background: </strong> ${personal}</li>
    <li><strong>Professional Background: </strong> ${professional}</li>
    <li><strong>Academic Background: </strong> ${academic}</li>
    <li><strong>Primary Work Computer: </strong> ${primaryComp}</li>
    <li><strong>Primary Work Location: </strong> ${primaryLoc}</li>
    <li><strong>Alternate Computer & Location: </strong> ${altComp}</li>
    <li><strong>Courses I'm Taking & Why: </strong>
    ${coursesListHTML}</li></ul>
    <div class="quote">
        <figure >
          <blockquote>
              ${quote1}
          </blockquote>
          <figcaption>${quoteAuthor}</figcaption>
        </figure>
    </div>
  `;
});

// Clear image preview and output when Reset is clicked
form.addEventListener('reset', function () {

  //reset to the initial 3 rows
  while (courseRowsContainer.children.length > 3) {
    courseRowsContainer.firstElementChild.remove();
  }
  
  outputDiv.innerHTML = "";
  imagePreview.src = "images/teresa_team_spirit2_a.png";
  imagePreview.alt = "Clemson Tiger Paw";
  imagePreview.style.display = 'block';  
  placeholderText.style.display = 'none';
});
