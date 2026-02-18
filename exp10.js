const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

const profileDiv = document.getElementById('profile');
const avatar = document.getElementById('avatar');
const name = document.getElementById('name');
const bio = document.getElementById('bio');
const followers = document.getElementById('followers');
const following = document.getElementById('following');
const repos = document.getElementById('repos');
const githubLink = document.getElementById('githubLink');
const errorMsg = document.getElementById('errorMsg');

// Extract username from link if needed
function extractUsername(input) {
  input = input.trim();
  if (input.includes('github.com/')) {
    const parts = input.split('github.com/');
    return parts[1].split('/')[0];
  }
  return input;
}

async function searchGitHub() {
  const userInput = searchInput.value;
  if (!userInput) return alert('Please enter a username or profile link!');
  const username = extractUsername(userInput);

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error('User not found');
    const data = await res.json();

    avatar.src = data.avatar_url;
    name.textContent = data.name || data.login;
    bio.textContent = data.bio || 'No bio available';
    followers.textContent = data.followers;
    following.textContent = data.following;
    repos.textContent = data.public_repos;
    githubLink.href = data.html_url;

    profileDiv.classList.remove('hidden');
    errorMsg.classList.add('hidden');
  } catch (err) {
    profileDiv.classList.add('hidden');
    errorMsg.classList.remove('hidden');
  }
}

searchBtn.addEventListener('click', searchGitHub);
searchInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') searchGitHub();
});
