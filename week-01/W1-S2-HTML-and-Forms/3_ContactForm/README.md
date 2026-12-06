# Exercise 3: Add a contact form

20 minutes · individual or pairs

## User story

As a portfolio owner, I want a contact form so potential employers or clients can reach me.

## Brief

Add a contact section with a form for name, email, phone, a reason for contact and a message.

Then try to break your own validation in DevTools and note what happens.

## Acceptance criteria

- Every field has a label linked by for and id
- Correct types: text, email, tel, a select and a textarea
- required on name, email and message; minlength on message
- The form submits to httpbin.org/post with method post
- A note in your README on what happened when you removed required in DevTools

## Suggested steps

1. Add a section with id contact and a form inside it
2. Add each label and field, with name and id attributes
3. Add validation attributes and a submit button
4. Submit to httpbin.org/post and read the response
5. Remove required in DevTools, submit again, and write down what you saw

## Trainer demo

`demo/form.html` posts to [httpbin.org/post](https://httpbin.org/post), which echoes back exactly what your browser sent. Look for your fields under `"form"` in the response.

## Break it on purpose

1. Open DevTools (right-click the form, then Inspect).
2. Find the `required` attribute on the message field and delete it.
3. Submit the form with the message empty.

Write down what happened in your README. What does this tell you about where validation really has to happen?
