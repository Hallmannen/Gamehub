<script>
    import { login } from "./remote";
    

</script>
<form {...login}>
    <input {...login.fields.username.as ("text")}placeholder="Type Username" />
    <input {...login.fields.password.as ("password")}placeholder="Type Password" />
    <button type="submit">login</button>
</form>
{#if login.result?.error}
  <p>{login.result.error}</p>
{/if}

<a href="Menu">Home</a>
<a href="Registrering">Create an account</a>
