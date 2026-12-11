<script>
    import { createAccount } from "./remote";

</script>
<form {...createAccount}>
    <input {...createAccount.fields.username.as ("text")}placeholder="Type Username" />
    <input {...createAccount.fields._password.as ("password")}placeholder="Type Password" />
    <button type="submit">create an account</button>
    {#each createAccount.fields.username.issues() ?? [] as issue}
     <p>{issue.message}</p>
{/each}
</form>
<h3>Type at least 8 characters as password</h3>
<a href="/">Home</a>
    