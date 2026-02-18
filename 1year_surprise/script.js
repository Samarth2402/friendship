function nextPage(page) {
    document.body.style.opacity = 0;
    setTimeout(function() {
        window.location.href = page;
    }, 500);
}

function showMemory(num) {

    const content = document.getElementById("memoryContent");

    let text = "";

    if (num === 1) {
        text = "First day aa ee divs hto jiyare apde peli vat kari ti 🥹 ane te mane puchiu tu taro roll number su che and me kidhu tu 57 😌 to pan te puchiu ke tu ej group ma cho ne pachi ame ena upr hasiya ta 😅 sorry ena mate 💛";
    }

    if (num === 2) {
        text = "Second jiyare apde peli var wp ma vat kari 💬 me tane msg kariyo ke ola ni masti no kar 😜 pachi thi apdi vat chalu thai ti and tu keti ke wp ej game insta nathi gamtu and use pan nathi karti wow 😌";
    }

    if (num === 3) {
        text = "Third apde badhiya block nu and all thaiu 😭 pachi maro bday aviyo eni pela badhiya and te mane wish no kariu and all 💔 but still today we are here 💛";
    }

    if (num === 4) {
        text = "Fourth apdi peli face to face personal meet mcd vari bday pachi ni 🍔 jiyare me tane chocolate api ti 😌 pan ee noti khadhi and rishi ni khadhi ti kutriiiiii 🐶😂";
    }

    if (num === 5) {
        text = "Fifth ee divs jiyare te mane maru pelu gift apiu 🎁 bov badha kinder joy tiyare sav thi happy hato hu full means full chotu 💛🥹";
    }

    if (num === 6) {
        text = "Sixth sav thi main jiyare apde ajay's ma maliya ekla 💍 and ee divs thi em thai gau ke apde sara frds 😌 apde bane hath thi ramta ta tu ring thi ramti ti and all badhu kariu tu ee meet ma 💛";
    }

    if (num === 7) {
        text = "Seventh apde tara bday ma maliya 🎂 ee divs best hato 🛵 hare fariya bike ma ride kari jamiu mast mast maja avi and taro bday enjoy kariyo 💛✨";
    }

    if (num === 8) {
        text = "Eight aa badha sweet memories che apdi 💛 pan kutrii apda kalesh koi divs nana nathi hota 😅 maha kalesh hoi che pan khabr nahi bane kai rit na hare rai jaye che game ee hoi to pan 😌";
    }

    content.innerHTML = text;
    content.style.opacity = 1;
}
