# Adaptive Multi-Step Form

A React form that builds itself from a JSON file. Change the JSON, and the steps, questions and inputs change with it.

**[Try the live demo](https://mariowork.github.io/adaptive-multistep-form-react/)** (nothing you type is stored)

| Text and dates                                                              | Yes / no and numbers                                                                    | The answers                                                            |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![A step with text and date questions](docs/screenshots/text-and-date.webp) | ![A step with yes or no buttons and a number](docs/screenshots/boolean-and-number.webp) | ![The last screen, listing the answers](docs/screenshots/answers.webp) |

## Features

- One step per group of questions, with Previous and Next.
- Next stays off until every question in the step has an answer.
- Answers are kept when you go back.
- Works with a keyboard, a screen reader and on a phone.
- Four question types: `text`, `number`, `date` and `boolean`.

## The JSON file

The form is described in [`data/form.json`](data/form.json):

```json
{
  "form": {
    "id": 1,
    "title": "Personal Info",
    "groups": [
      {
        "id": 1,
        "title": "Basic Info",
        "questions": [
          { "id": 1, "title": "What is your first name?", "type": "text" },
          { "id": 2, "title": "When were you born?", "type": "date" }
        ]
      }
    ],
    "outro": { "title": "Thank you!", "description": "Press submit to see your answers." }
  }
}
```

The form, groups and questions can also have a `description`.

## Run it

Needs Node 26 and Yarn 1.

```bash
git clone https://github.com/MarioWork/adaptive-multistep-form-react.git
cd adaptive-multistep-form-react
yarn
yarn dev
```

## Built with

React 19, TypeScript, styled-components and Vite, tested with Vitest and Testing Library. The step logic is one pure
reducer, [`stepsReducer.ts`](src/pages/MultiStepForm/stepsReducer.ts).

## License

[MIT](LICENSE)
