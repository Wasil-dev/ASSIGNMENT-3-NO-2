async function findUser() {
      const user = document.getElementById("username").value.trim();
      if (!user) return;

      const url = `https://api.github.com/users/${user}`;
      try {
        const res = await fetch(url);
        const data = await res.json();

        if (data.message === "Not Found") {
          document.getElementById("result").innerHTML = "<p>User not found.</p>";
          return;
        }

        let output = `
          <div class="card">
            <img src="${data.avatar_url}" alt="profile picture">
            <h3>${data.login}</h3>
            <p>${data.bio || "No bio available"}</p>
            <p>Followers: ${data.followers} | Following: ${data.following}</p>
            <p>Public Repos: ${data.public_repos}</p>
            <a href="${data.html_url}" target="_blank">View Profile</a>
          </div>
        `;
        document.getElementById("result").innerHTML = output;
      } catch (err) {
        document.getElementById("result").innerHTML = "<p>Error loading data.</p>";
      }
    }