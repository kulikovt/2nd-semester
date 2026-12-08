fetch("./data/program.json")
  .then(response => response.json())
  .then(data => {
    console.log(data.program);
    console.log(data.people);

    document.title = data.program.title;

    document.querySelector("#program-title").textContent = data.program.title;

    document.querySelector("#program-description").textContent = data.program.description;

    document.querySelector("#program-details").textContent = data.program.details;

    document.querySelector("#programUrl").innerHTML =
      `<a href="${data.program.programUrl}" target="_blank"><br>${data.program.programUrl}</a>`;

    document.querySelector("#people-list").innerHTML = data.people
      .map(person => `
        <div class="person-card">
          <img src="${person.photo}" alt="${person.alt}">
          <div class="person-info">
            <p class="margin_01rem"><strong>${person.role}</strong></p>
            <h3>${person.name}</h3>
            <a href="mailto:${person.email}">${person.email}</a>
            ${person.links
            .map(link => `<div><a href="${link.url}" target="_blank">${link.text}</a></div>`)
             .join("")}
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные о программе:", error));