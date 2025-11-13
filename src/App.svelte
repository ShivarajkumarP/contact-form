<script>
	let name = "";
	let email = "";
	let message = "";

	const submitForm = () => {
		alert(`Message from ${name} (${email}): ${message}`);
	};
</script>

<main>
	<h1>Contact Us</h1>
	<form on:submit|preventDefault={submitForm}>
		<input placeholder="Name" bind:value={name} required />
		<input type="email" placeholder="Email" bind:value={email} required />
		<textarea placeholder="Message" bind:value={message}></textarea>
		<button type="submit">Send</button>
	</form>
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 2rem;
		font-family: sans-serif;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		width: 320px;
	}

	input,
	textarea,
	button {
		padding: 0.5rem;
		font-size: 1rem;
	}
</style>
