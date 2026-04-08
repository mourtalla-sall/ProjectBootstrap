if (document.getElementById('submit')) {
    let firstName = document.getElementById('firstName')
    let name = document.getElementById('name')
    let email = document.getElementById('email')
    let mdp = document.getElementById('mdp')
    let submit = document.getElementById('submit')

    submit.addEventListener('click', () => {
        if (!email.value.endsWith('@laplateforme.io')) {
            console.log("L'email doit terminer par @laplateforme.io");
            return;
        }

        const user = {
            "name": name.value,
            "firstName": firstName.value,
            "email": email.value,
            "mdp": mdp.value,
        }

        let users = JSON.parse(localStorage.getItem("users"));

        if (users !== null) {
            users.push(user)
            localStorage.setItem("users", JSON.stringify(users))
        } else {
            localStorage.setItem('users', JSON.stringify([user]))
        }
    })
}
if (document.getElementById('valider')) {
    let conemail = document.getElementById('conemail')
    let conmdp = document.getElementById('conmdp') 
    let valider = document.getElementById('valider')

    valider.addEventListener('click', () => {
        if (!conemail.value.endsWith('@laplateforme.io')) {
            console.log("L'email doit terminer par @laplateforme.io");
            return;
        }

        let users = JSON.parse(localStorage.getItem("users"));

        if (users !== null) {
            let userFound = users.find(us => us.email === conemail.value && us.mdp === conmdp.value);

            if (userFound) {
                alert("Connexion réussie !");
            } else {
                console.log("Email ou mot de passe incorrect");
            }
        } else {
            console.log("Aucun compte enregistré");
        }
    })
}