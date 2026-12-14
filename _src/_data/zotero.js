module.exports = async function () {
  const url = "https://api.zotero.org/groups/6650817/items/top?limit=100";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Zotero: ${res.status}`);
  return res.json();
};
