// Panggil API milik sendiri dari komponen client. Selalu mengembalikan { data } atau { error }.
export async function kirimJson(url, method = "GET", body) {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });
    const json = await res.json();
    return res.ok ? { data: json.data } : { error: json.error, status: res.status };
  } catch {
    return { error: "Something went wrong. Please try again." };
  }
}