const translations = {
  en: {
    skip:'Skip to content',navAbout:'About',navProjects:'Projects',navSkills:'Toolkit',navContact:'Connect',heroLabel:'TYONE37 · DEVELOPER PORTFOLIO',heroTitle:'From ideas.<br>To things<br><span>that make a difference.</span>',heroDescription:'Hi, I’m Tyone37. This is where I share my software projects — from a supermarket point-of-sale system to a student productivity app.',viewProjects:'Explore my work',githubProfile:'GitHub profile',heroFoot:'Structured code. Purposeful products.',stripLabel:'TECHNOLOGIES USED',projectLabel:'SELECTED WORK',projectTitle:'Projects tell the story.',projectIntro:'Two different problems.<br>One hands-on approach to learning.',illustration:'Interface illustration · not a product screenshot',businessApp:'BUSINESS APPLICATION',posDescription:'A supermarket point-of-sale system that brings products, work shifts and invoices together in one web application.',posFeature1:'Cashier, Manager and Admin permissions',posFeature2:'Cart, checkout and invoice snapshots',posFeature3:'JPA, transactions and business logic tests',caseStudy:'Explore project',productivityApp:'STUDENT PRODUCTIVITY',studyDescription:'A student workspace that brings together to-dos, notes and deadlines to make daily study easier to organize.',studyFeature1:'A dashboard for the study overview',studyFeature2:'To-do, note and deadline management',studyFeature3:'Angular connected to Express APIs and MySQL',aboutLabel:'BEHIND THE CODE',aboutTitle:'A little about<br>the person behind it.',aboutDescription:'I introduce myself through the things I build: software for practical problems, from working at a checkout counter to organizing student tasks.',aboutMore:'This portfolio focuses on workflows, technology choices and application structure. Explore each project to learn more about the product.',exploreGithub:'Explore on GitHub',skillsLabel:'THE TOOLKIT',skillsTitle:'The tools behind the products.',skillsIntro:'Technologies used<br>in the two featured projects.',dataTitle:'Data & testing',contactLabel:'LET’S CONNECT',contactTitle:'One conversation.<br>A few new ideas.',contactDescription:'Explore the code and connect with me on GitHub.',connectGithub:'Find me on GitHub',footerText:'Learning through projects. Improving with every version.',projectDetails:'PROJECT NOTES'
  }
};
Object.assign(translations.en, {
  heroLabel:'WEB DEVELOPER · PERSONAL PORTFOLIO',
  heroTitle:'Nguyễn<br>Thanh Tú<span>.</span>',
  heroTagline:'Building for the web. Learning through projects.',
  heroDescription:'A fourth-year Information Technology student at Quy Nhon University. I’m looking for opportunities as a Web Developer, with a foundation in Java, JavaScript and databases.',
  heroContact:'Get in touch',businessApp:'COLLABORATIVE PROJECT',
  posDescription:'A supermarket point-of-sale system. My work focuses on product management, work shift management and user permissions.',
  posFeature1:'Product management',posFeature2:'Work shift management',posFeature3:'Role-based user permissions',
  productivityApp:'PERSONAL PROJECT · FULL-STACK',
  studyDescription:'A student productivity app I built end to end: from the interface and APIs to data storage, helping students organize their daily work.',
  educationLabel:'EDUCATION',university:'Quy Nhon University',educationDescription:'Information Technology · Fourth-year student',
  aboutDescription:'I’m Tú, an Information Technology student working towards a career in web development. I learn by building products and solving specific problems.',
  aboutMore:'From management features in POS-Supermarket to building StudyTask end to end, I’m connecting what I learn about interfaces, backend logic and data.',
  researchTitle:'Currently exploring · RAG',researchDescription:'Researching Retrieval-Augmented Generation for my academic project.',
  skillsIntro:'Programming foundations, web technologies<br>and tools for development.',languagesTitle:'Languages',webTitle:'Technologies used',toolsTitle:'Tools & AI',
  contactTitle:'Let’s build<br>something useful next.',contactDescription:'I’m looking for opportunities to grow as a Web Developer.',emailMe:'Send me an email'
});
const original = new Map([...document.querySelectorAll('[data-i]')].map(el => [el, el.innerHTML]));
let language = 'vi';
let activeProject = null;
const dialog = document.querySelector('#project-dialog');
const details = {
  vi: {
    pos: {title:'POS-Supermarket',body:'<h3>Bài toán</h3><p>Tổ chức thao tác bán hàng, quản lý sản phẩm và hóa đơn theo từng vai trò trong siêu thị.</p><h3>Luồng sản phẩm</h3><p>Đăng nhập theo quyền → mở ca → tạo giỏ hàng → quét hoặc tìm sản phẩm → thanh toán → xem và in hóa đơn.</p><h3>Công nghệ & cách tổ chức</h3><ul><li>Java 21, Spring Boot, Spring Security, Thymeleaf và TypeScript.</li><li>MySQL, JPA và JPQL; service phụ trách validation, tiền, tồn và transaction.</li><li>JUnit 5, Mockito và Spring Security Test cho kiểm thử nghiệp vụ, đăng nhập và phân quyền.</li></ul><p class="detail-note">Phạm vi hiện tại chưa có chức năng đóng ca, engine khuyến mãi hoặc hóa đơn điện tử. Đóng góp của mình: quản lý sản phẩm, quản lý ca làm việc và phân quyền người dùng.</p><a class="button primary" href="https://github.com/Tyone37/POS-Supermarket" target="_blank" rel="noopener">Xem repository trên GitHub</a>'},
    study: {title:'StudyTask',body:'<h3>Bài toán</h3><p>Tập trung công việc học tập, ghi chú và các mốc nộp bài vào một không gian dành cho sinh viên.</p><h3>Tính năng</h3><ul><li>Dashboard tổng quan: todo gần đây, ghi chú mới và deadline sắp tới.</li><li>Các màn hình quản lý todo, ghi chú và deadline.</li><li>Đăng nhập, đăng ký và lưu dữ liệu qua backend API.</li></ul><h3>Công nghệ</h3><p>Angular và TypeScript ở frontend; Node.js, Express và MySQL ở backend.</p><p class="detail-note">Giao diện trên portfolio là bản minh họa. Mình tự phát triển toàn bộ dự án, bao gồm frontend, backend và phần lưu trữ dữ liệu.</p><a class="button primary" href="https://github.com/Tyone37/StudyTask" target="_blank" rel="noopener">Xem repository trên GitHub</a>'}
  },
  en: {
    pos: {title:'POS-Supermarket',body:'<h3>The problem</h3><p>Organize sales, products and invoices around different roles in a supermarket.</p><h3>Product workflow</h3><p>Role-based login → open a shift → create a cart → scan or find products → checkout → view and print the invoice.</p><h3>Technology & structure</h3><ul><li>Java 21, Spring Boot, Spring Security, Thymeleaf and TypeScript.</li><li>MySQL, JPA and JPQL; service logic handles validation, money, stock and transactions.</li><li>JUnit 5, Mockito and Spring Security Test for business logic, login and permissions.</li></ul><p class="detail-note">The current scope excludes shift closing, a promotion engine and e-invoicing. My contributions cover product management, work shift management and user permissions.</p><a class="button primary" href="https://github.com/Tyone37/POS-Supermarket" target="_blank" rel="noopener">View repository on GitHub</a>'},
    study: {title:'StudyTask',body:'<h3>The problem</h3><p>Bring student tasks, notes and assignment deadlines into one workspace.</p><h3>Features</h3><ul><li>A dashboard with recent to-dos, new notes and upcoming deadlines.</li><li>Dedicated to-do, note and deadline management views.</li><li>Login, registration and data storage through backend APIs.</li></ul><h3>Technology</h3><p>Angular and TypeScript on the frontend; Node.js, Express and MySQL on the backend.</p><p class="detail-note">The portfolio interface is an illustration. I built the complete project, including the frontend, backend and data storage.</p><a class="button primary" href="https://github.com/Tyone37/StudyTask" target="_blank" rel="noopener">View repository on GitHub</a>'}
  }
};
function renderDetails() {
  const entry = details[language][activeProject];
  document.querySelector('#dialog-title').textContent = entry.title;
  document.querySelector('#dialog-body').innerHTML = entry.body;
}
function setLanguage(next) {
  language = next;
  document.documentElement.lang = language;
  for (const [el, value] of original) el.innerHTML = language === 'vi' ? value : (translations.en[el.dataset.i] || value);
  const control = document.querySelector('#language');
  control.textContent = language === 'vi' ? 'EN' : 'VI';
  control.setAttribute('aria-label', language === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
  document.querySelector('#theme').setAttribute('aria-label', language === 'vi' ? 'Đổi giao diện sáng/tối' : 'Toggle light and dark theme');
  if (dialog.open) renderDetails();
}
document.querySelector('#language').addEventListener('click', () => setLanguage(language === 'vi' ? 'en' : 'vi'));
document.querySelector('#theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  document.querySelector('#theme').setAttribute('aria-pressed', String(next === 'dark'));
});
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  activeProject = button.dataset.project;
  renderDetails();
  dialog.showModal();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
});
