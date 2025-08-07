
//Just to make sure it loads in after the dom is loaded and not before, thus breaking everything to hell
  document.addEventListener('DOMContentLoaded', () => {
      const basePath = '../Globals';


      //Calling the CSS so that it doesn't just call the HTML and cause everything to look wildly terrible
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${basePath}/GlobalHeader.css`;
      document.head.appendChild(link);
    // Gotta change the variable here to make sure that it knows this is a different thing and doesn't implode on itself
      const link1 = document.createElement('link')
      link1.rel = 'stylesheet';
      link1.href = `${basePath}/GlobalFooter.css`;
      document.head.prepend(link1);

      //Header/Footer stuff, difficult to understand honestly but, I've got a decent handle on it I think?
      fetch(`${basePath}/GlobalHeader.html`)
          .then(res => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.text();
          })
          .then(html => {

              //Make sure the header isn't in the middle of the  page
              document.body.insertAdjacentHTML('afterbegin', html);

      fetch(`${basePath}/GlobalFooter.html`)
          .then(res => {
              if(!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.text();
          })
          .then(html => {
              document.body.insertAdjacentHTML('beforeend', html);
          })
          })
  })

