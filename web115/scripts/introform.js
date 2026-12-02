const form = document.getElementById('mainForm');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const placeholderText = document.getElementById('placeholderText');
const courseRowsContainer = document.getElementById('courseRowsContainer');
const addRowBtn = document.getElementById('addRowBtn');
const removeRowBtn = document.getElementById('removeRowBtn');
const outputDiv = document.getElementById('output');

let rowCount = 1;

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
  rowCount++;
  const newRow = document.createElement('div');
  newRow.className = 'horizontal-row';
  newRow.id = `courseRow${rowCount}`;

  newRow.innerHTML = `
    <div class="col">
      <label for="courseCode${rowCount}">Course Code</label>
      <input type="text" id="courseCode${rowCount}">
    </div>
    <div class="col">
      <label for="courseName${rowCount}">Course Name</label>
      <input type="text" id="courseName${rowCount}">
    </div>
    <div class="col">
      <label for="instructor${rowCount}">Instructor</label>
      <input type="text" id="instructor${rowCount}">
    </div>
    <div class="col">
      <label for="credits${rowCount}">Credits</label>
      <input type="text" id="credits${rowCount}">
    </div>
  `;

  courseRowsContainer.appendChild(newRow);
});

// Remove the last added row in Fieldset 4 (keeps at least 1 row)
removeRowBtn.addEventListener('click', function () {
  if (rowCount > 1) {
    const lastRow = document.getElementById(`courseRow${rowCount}`);
    courseRowsContainer.removeChild(lastRow);
    rowCount--;
  }
});

// Handle Form Submission
form.addEventListener('submit', function (e) {
  e.preventDefault();

  // Gather Fieldset 1 values
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const animal = document.getElementById('animal').value;

  // Gather Fieldset 2 values
  const caption = document.getElementById('caption').value;
  const imgSrc = imagePreview.style.display === 'block' ? imagePreview.src : '';

  // Gather Fieldset 3 values
  const note1 = document.getElementById('textarea1').value;
  const note2 = document.getElementById('textarea2').value;
  const note3 = document.getElementById('textarea3').value;
  const note4 = document.getElementById('textarea4').value;

  // Gather Fieldset 4 values into bullet list items
  let coursesListHTML = '<ul>';
  for (let i = 1; i <= rowCount; i++) {
    const code = document.getElementById(`courseCode${i}`).value;
    const name = document.getElementById(`courseName${i}`).value;
    const instructor = document.getElementById(`instructor${i}`).value;
    const credits = document.getElementById(`credits${i}`).value;

    if (code || name || instructor || credits) {
      coursesListHTML += `<li><strong>${code}</strong> - ${name} (Instructor: ${instructor}, Credits: ${credits})</li>`;
    }
  }
  coursesListHTML += '</ul>';

  // Gather Fieldset 5 values
  const extra1 = document.getElementById('extra1').value;
  const extra2 = document.getElementById('extra2').value;

  // Output values below the form
  outputDiv.innerHTML = `
    <h2>Submitted Information</h2>
    <p><strong>First Name:</strong> ${firstName}</p>
    <p><strong>Last Name:</strong> ${lastName}</p>
    <p><strong>Animal:</strong> ${animal}</p>
    ${imgSrc ? `<p><img src="${imgSrc}" alt="Submitted Image" style="max-width: 200px;"></p>` : ''}
    <p><strong>Caption:</strong> ${caption}</p>
    <p><strong>Note 1:</strong> ${note1}</p>
    <p><strong>Note 2:</strong> ${note2}</p>
    <p><strong>Note 3:</strong> ${note3}</p>
    <p><strong>Note 4:</strong> ${note4}</p>
    <p><strong>Courses:</strong></p>
    ${coursesListHTML}
    <p><strong>Additional Info 1:</strong> ${extra1}</p>
    <p><strong>Additional Info 2:</strong> ${extra2}</p>
  `;
});

// Clear image preview and output when Reset is clicked
form.addEventListener('reset', function () {
  imagePreview.src = '';
  imagePreview.style.display = 'none';
  placeholderText.style.display = 'block';
  outputDiv.innerHTML = '';
});
