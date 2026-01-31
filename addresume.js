 // Supabase config
  const supabaseUrl = "https://YOUR_PROJECT_ID.supabase.co";
  const supabaseKey = "YOUR_PUBLIC_ANON_KEY";
  const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

  // DOM Elements
  const resumeForm = document.getElementById('resumeForm');
  const previewBtn = document.getElementById('previewBtn');
  const buildBtn = document.getElementById('buildBtn');
  const resumePreview = document.getElementById('resumePreview');
  const profileImageInput = document.getElementById('profileImage');
  const imagePreview = document.getElementById('imagePreview');
  const fileName = document.getElementById('fileName');
  const summaryTextarea = document.getElementById('summary');
  const summaryCount = document.getElementById('summaryCount');
  const addEducationBtn = document.getElementById('addEducation');
  const addExperienceBtn = document.getElementById('addExperience');
  const addProjectBtn = document.getElementById('addProject');
  const addCertificationBtn = document.getElementById('addCertification');
  const skillsInput = document.getElementById('skills');
  const skillsTags = document.getElementById('skillsTags');
  const downloadPdfBtn = document.getElementById('downloadPdf');
  const printResumeBtn = document.getElementById('printResume');

  // Image Preview
  profileImageInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (file) {
          fileName.textContent = file.name;
          const reader = new FileReader();
          reader.onload = function(e) {
              imagePreview.innerHTML = `<img src="${e.target.result}" alt="Profile Preview">`;
              imagePreview.style.display = 'block';
          }
          reader.readAsDataURL(file);
      }
  });

  // Summary char counter
  summaryTextarea.addEventListener('input', function() {
      let count = this.value.length;
      if (count > 500) {
          this.value = this.value.substring(0, 500);
          count = 500;
      }
      summaryCount.textContent = count;
  });

  // Add Education
  addEducationBtn.addEventListener('click', function() {
      const educationList = document.getElementById('educationList');
      const newItem = document.createElement('div');
      newItem.className = 'education-item';
      newItem.innerHTML = `
          <div class="form-row">
              <div class="form-group">
                  <label>Degree/Diploma *</label>
                  <input type="text" name="degree[]" placeholder="Bachelor of Science in Computer Science" required>
              </div>
              <div class="form-group">
                  <label>University/College *</label>
                  <input type="text" name="university[]" placeholder="University of Technology" required>
              </div>
          </div>
          <div class="form-row">
              <div class="form-group">
                  <label>Graduation Year *</label>
                  <input type="text" name="gradYear[]" placeholder="2020" required>
              </div>
              <div class="form-group">
                  <label>GPA/Score</label>
                  <input type="text" name="gpa[]" placeholder="3.8/4.0">
              </div>
          </div>
          <button type="button" class="remove-btn">Remove</button>
      `;
      educationList.appendChild(newItem);
      newItem.querySelector('.remove-btn').addEventListener('click', () => newItem.remove());
  });

  // Add Experience
  addExperienceBtn.addEventListener('click', function() {
      const experienceList = document.getElementById('experienceList');
      const newItem = document.createElement('div');
      newItem.className = 'experience-item';
      newItem.innerHTML = `
          <div class="form-row">
              <div class="form-group">
                  <label>Job Title *</label>
                  <input type="text" name="jobTitleExp[]" placeholder="Software Developer" required>
              </div>
              <div class="form-group">
                  <label>Company *</label>
                  <input type="text" name="company[]" placeholder="Tech Solutions Inc." required>
              </div>
          </div>
          <div class="form-row">
              <div class="form-group">
                  <label>Start Date *</label>
                  <input type="text" name="startDate[]" placeholder="Jan 2020" required>
              </div>
              <div class="form-group">
                  <label>End Date</label>
                  <input type="text" name="endDate[]" placeholder="Present">
              </div>
          </div>
          <div class="form-group">
              <label>Responsibilities & Achievements *</label>
              <textarea name="responsibilities[]" rows="3" placeholder="Describe your responsibilities..." required></textarea>
          </div>
          <button type="button" class="remove-btn">Remove</button>
      `;
      experienceList.appendChild(newItem);
      newItem.querySelector('.remove-btn').addEventListener('click', () => newItem.remove());
  });

  // Add Project
  addProjectBtn.addEventListener('click', function() {
      const projectList = document.getElementById('projectList');
      const newItem = document.createElement('div');
      newItem.className = 'project-item';
      newItem.innerHTML = `
          <div class="form-row">
              <div class="form-group">
                  <label>Project Name *</label>
                  <input type="text" name="projectName[]" required>
              </div>
              <div class="form-group">
                  <label>Technologies Used</label>
                  <input type="text" name="projectTech[]">
              </div>
          </div>
          <div class="form-group">
              <label>Project Description *</label>
              <textarea name="projectDesc[]" rows="3" required></textarea>
          </div>
          <button type="button" class="remove-btn">Remove</button>
      `;
      projectList.appendChild(newItem);
      newItem.querySelector('.remove-btn').addEventListener('click', () => newItem.remove());
  });

  // Add Certification
  addCertificationBtn.addEventListener('click', function() {
      const certificationList = document.getElementById('certificationList');
      const newItem = document.createElement('div');
      newItem.className = 'certification-item';
      newItem.innerHTML = `
          <div class="form-row">
              <div class="form-group">
                  <label>Certification Name *</label>
                  <input type="text" name="certName[]" required>
              </div>
              <div class="form-group">
                  <label>Issuing Organization</label>
                  <input type="text" name="certOrg[]">
              </div>
          </div>
          <div class="form-row">
              <div class="form-group">
                  <label>Date Earned</label>
                  <input type="text" name="certDate[]">
              </div>
          </div>
          <button type="button" class="remove-btn">Remove</button>
      `;
      certificationList.appendChild(newItem);
      newItem.querySelector('.remove-btn').addEventListener('click', () => newItem.remove());
  });

  // Skills preview
  skillsInput.addEventListener('input', updateSkillsPreview);
  function updateSkillsPreview() {
      const skills = skillsInput.value.split(',').map(s => s.trim()).filter(s => s.length>0);
      skillsTags.innerHTML = '';
      skills.forEach(skill => {
          const tag = document.createElement('span');
          tag.className = 'skill-tag-preview';
          tag.textContent = skill;
          skillsTags.appendChild(tag);
      });
  }
  updateSkillsPreview();

  // Collect Resume Data
  function collectResumeData() {
      const formData = new FormData(resumeForm);
      return {
          full_name: formData.get('fullName'),
          job_title: formData.get('jobTitle'),
          email: formData.get('email'),
          phone: formData.get('phone'),
          address: formData.get('address'),
          linkedin: formData.get('linkedin'),
          summary: formData.get('summary'),
          skills: formData.get('skills') ? formData.get('skills').split(',').map(s=>s.trim()) : [],
          education: formData.getAll('degree[]').map((_,i)=>({
              degree: formData.getAll('degree[]')[i],
              university: formData.getAll('university[]')[i],
              gradYear: formData.getAll('gradYear[]')[i],
              gpa: formData.getAll('gpa[]')[i]
          })),
          experience: formData.getAll('jobTitleExp[]').map((_,i)=>({
              jobTitle: formData.getAll('jobTitleExp[]')[i],
              company: formData.getAll('company[]')[i],
              startDate: formData.getAll('startDate[]')[i],
              endDate: formData.getAll('endDate[]')[i],
              responsibilities: formData.getAll('responsibilities[]')[i]
          })),
          projects: formData.getAll('projectName[]').map((_,i)=>({
              name: formData.getAll('projectName[]')[i],
              tech: formData.getAll('projectTech[]')[i],
              description: formData.getAll('projectDesc[]')[i]
          })),
          certifications: formData.getAll('certName[]').map((_,i)=>({
              name: formData.getAll('certName[]')[i],
              organization: formData.getAll('certOrg[]')[i],
              date: formData.getAll('certDate[]')[i]
          }))
      };
  }

  // Save to Supabase
  async function saveResumeToSupabase() {
      const resumeData = collectResumeData();
      const { data, error } = await supabase.from('resumes').insert([resumeData]);
      if(error){ console.error(error); alert("Error saving resume!"); return false; }
      return true;
  }

  // Update Resume Preview
  function updateResumePreview() {
      const formData = new FormData(resumeForm);
      document.querySelector('.resume-name').textContent = formData.get('fullName') || 'John Doe';
      document.querySelector('.resume-title').textContent = formData.get('jobTitle') || 'Software Developer';

      // Contact Info
      const contactInfo = document.querySelector('.contact-info');
      contactInfo.innerHTML = '';
      ['email','phone','address','linkedin'].forEach(field=>{
          const value = formData.get(field);
          if(value) contactInfo.innerHTML += `<p>${value}</p>`;
      });

      // Profile Image
      const profileImage = imagePreview.querySelector('img');
      if(profileImage && profileImage.src){
          const headerLeft = document.querySelector('.header-left');
          const existingImg = headerLeft.querySelector('img');
          if(!existingImg){
              const imgElement = document.createElement('img');
              imgElement.src = profileImage.src;
              imgElement.alt = 'Profile Image';
              imgElement.style.cssText = 'width:80px;height:80px;border-radius:50%;object-fit:cover;margin-bottom:10px;';
              headerLeft.prepend(imgElement);
          }
      }

      // Summary
      document.querySelector('.summary-content').textContent = formData.get('summary') || '';

      // Education
      const educationSection = document.querySelector('.resume-section:nth-child(2) .section-content');
      educationSection.innerHTML = '';
      const degrees = formData.getAll('degree[]');
      const universities = formData.getAll('university[]');
      const gradYears = formData.getAll('gradYear[]');
      const gpas = formData.getAll('gpa[]');
      degrees.forEach((degree,i)=>{
          if(degree && universities[i]){
              const eduItem = document.createElement('div');
              eduItem.innerHTML = `<h4>${degree}</h4><p>${universities[i]}</p><p>${gradYears[i] ? 'Graduated: '+gradYears[i]:''}${gpas[i]? ' | GPA:'+gpas[i]:''}</p>`;
              educationSection.appendChild(eduItem);
          }
      });

      // Experience
      const experienceSection = document.querySelector('.resume-section:nth-child(3) .section-content');
      experienceSection.innerHTML='';
      const jobTitles = formData.getAll('jobTitleExp[]');
      const companies = formData.getAll('company[]');
      const startDates = formData.getAll('startDate[]');
      const endDates = formData.getAll('endDate[]');
      const responsibilities = formData.getAll('responsibilities[]');
      jobTitles.forEach((job,i)=>{
          if(job && companies[i]){
              const expItem = document.createElement('div');
              expItem.innerHTML=`<h4>${job}</h4><p>${companies[i]}</p><p>${startDates[i]}${endDates[i]?' - '+endDates[i]:''}</p><p>${responsibilities[i]}</p>`;
              experienceSection.appendChild(expItem);
          }
      });

      // Skills
      const skillsSection = document.querySelector('.skills-list');
      skillsSection.innerHTML='';
      const skills = formData.get('skills')? formData.get('skills').split(',').map(s=>s.trim()):[];
      skills.forEach(skill=>{
          const span = document.createElement('span');
          span.className='skill-tag';
          span.textContent=skill;
          skillsSection.appendChild(span);
      });

      // Projects
      const projectsSection = document.querySelector('.resume-section:nth-child(5) .section-content');
      projectsSection.innerHTML='';
      const projectNames=formData.getAll('projectName[]');
      const projectTechs=formData.getAll('projectTech[]');
      const projectDescs=formData.getAll('projectDesc[]');
      projectNames.forEach((name,i)=>{
          if(name){
              const div=document.createElement('div');
              div.innerHTML=`<h4>${name}</h4>${projectTechs[i]? '<p>'+projectTechs[i]+'</p>':''}<p>${projectDescs[i]}</p>`;
              projectsSection.appendChild(div);
          }
      });

      // Certifications
      const certSection=document.querySelector('.resume-section:nth-child(6) .section-content');
      certSection.innerHTML='';
      const certNames=formData.getAll('certName[]');
      const certOrgs=formData.getAll('certOrg[]');
      const certDates=formData.getAll('certDate[]');
      certNames.forEach((name,i)=>{
          if(name){
              const div=document.createElement('div');
              div.innerHTML=`<h4>${name}</h4>${certOrgs[i]? '<p>'+certOrgs[i]+'</p>':''}${certDates[i]? '<p>'+certDates[i]+'</p>':''}`;
              certSection.appendChild(div);
          }
      });
  }

  // Preview button
  previewBtn.addEventListener('click', updateResumePreview);

  // Submit button
  resumeForm.addEventListener('submit', async function(e){
      e.preventDefault();
      updateResumePreview();
      const saved = await saveResumeToSupabase();
      if(saved) alert("Resume built & saved successfully!");
  });

  // Download & Print
  downloadPdfBtn.addEventListener('click',()=>alert('Download PDF functionality placeholder'));
  printResumeBtn.addEventListener('click', ()=>{
      const printContent = document.getElementById('resumePreview').innerHTML;
      const originalContent = document.body.innerHTML;
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;
      location.reload();
  });