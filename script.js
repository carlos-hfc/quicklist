const input = document.getElementById("input")
const form = document.querySelector("main form")
const alertMsg = document.querySelector("div.alert")
const alertBtn = alertMsg.querySelector("button")

alertBtn.addEventListener("click", () => {
  alertMsg.classList.remove("flex")
})

form.onsubmit = event => {
  event.preventDefault()

  if (input.value.trim()) {
    const labelItems = document.querySelectorAll("label.item")

    generateItem({
      id: labelItems.length,
      text: input.value
    })
    input.value = ""
  }

  document.querySelectorAll(".item button").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.remove()

      alertMsg.classList.add("flex")

      setTimeout(() => alertMsg.classList.remove("flex"), 5000)
    })
  })
}

function generateItem(object) {
  const divItems = document.querySelector(".items")

  const label = document.createElement("label")
  const input = document.createElement("input")
  const p = document.createElement("p")
  const button = document.createElement("button")
  const img = document.createElement("img")
  img.src = "assets/thrash.svg"
  button.setAttribute("aria-label", "Excluir")
  button.appendChild(img)

  p.textContent = object.text

  input.type = "checkbox"
  input.classList.add("checkbox")

  label.setAttribute("data-id", object.id)
  label.classList.add("item")
  label.appendChild(input)
  label.appendChild(p)
  label.appendChild(button)

  divItems.appendChild(label)
}