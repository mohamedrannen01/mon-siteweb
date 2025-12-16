// src/api/projectsApi.js
const API_URL ='http://localhost:4000/projects';

export async function getProjects() {
const res = await fetch(API_URL);
if (!res.ok) {
throw new Error('Erreur lors du chargement des projets');
}
return res.json();
}

export async function createProject(project) {
const res = await fetch(API_URL, {
method: 'POST'
,

headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(project),
});
if (!res.ok) {
throw new Error('Erreur lors de la création du projet');
}
return res.json();}
export async function updateProject(id, project) {
const res = await fetch(`${API_URL}/${id}`, {
method: 'PUT'
,

headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(project),
});
if (!res.ok) {
throw new Error('Erreur lors de la mise à jour du projet');
} return res.json();}

export async function deleteProject(id) {
const res = await fetch(`${API_URL}/${id}`, {
method: 'DELETE'
,

});
if (!res.ok) {
throw new Error('Erreur lors de la suppression du projet');
}
return true;
}