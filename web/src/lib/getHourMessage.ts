function getHourMessage(hour: number) {


    if (6 < hour && hour < 12) {
        return "Bom dia," 
    } else if (hour < 18) {
        return "Boa tarde," 
    } else {
        return "Boa noite," 
    }

}

export default getHourMessage;