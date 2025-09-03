import { KnitServer as Knit } from "@rbxts/knit";

declare global {
	interface KnitServices {
		["template.service"]: typeof template_service;
	}
}


const template_service = Knit.CreateService({
    Name: "template.service",
    Client: {
        message_server(player : Player, message : string) {
            print(`${player.Name} has sent a message to the server: ${message}`)
        }
    },

    KnitInit() {

    },

    KnitStart() {

    },
})

export = template_service