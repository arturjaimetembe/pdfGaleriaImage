import { uniqueJs } from './unique.js';
import { customizeJs } from './customize.js';

document.addEventListener('DOMContentLoaded', () => {
  const tabLinks = document.querySelectorAll('.tab-link');
  const tabContents = document.querySelectorAll('.tab-content');

  tabLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Remove 'active' class from all links and contents
      tabLinks.forEach(l => {
        l.classList.remove('active');
      });
      tabContents.forEach(c => c.classList.remove('active'));

      // Add 'active' class to the clicked link
      link.classList.add('active');
      // console.log(link.getAttribute('data-tab'));

      // Show the corresponding tab content
      const targetTabId = link.dataset.tab;
      document.getElementById(targetTabId).classList.add('active');

    });
  });

});

window.addEventListener('load',async()=>{
    await uniqueJs();
    // Custimize
    await customizeJs();
})