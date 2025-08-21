import Mustache from 'mustache'
const url = `https://pokeapi.co/api/v2/pokemon?limit=100`

const cardTemplate = document.getElementById('cardTemplate').innerHTML
const cardsContainer = document.getElementById('cardsContainer')

const infoTemplate = document.getElementById('infoTemplate').innerHTML
const infoContainer = document.getElementById('infoContainer')


fetch(url)
  .then(response => response.json())
  .then((data) => {
    data.results.forEach((result) => {
      fetch(result.url)
        .then(response => response.json())
        .then((data) => {
          const pokemonInfo = {
            name: data.name,
            image: data.sprites.front_default,
            abilities: data.abilities.map((anAbility) => { return anAbility.ability.name}).join(", ")
          }

          const output = Mustache.render(cardTemplate, pokemonInfo)
          cardsContainer.insertAdjacentHTML('beforeend', output)


          document.getElementById(data.name).addEventListener('click', (event) => {
            const detailInfo = {
              name: data.name,
              image: data.sprites.front_shiny,
              types: data.types.map((aType) => { return aType.type.name }).join(", ")
            }
            const output = Mustache.render(infoTemplate, detailInfo)
            infoContainer.innerHTML = output


          })


        })

    })

  })
