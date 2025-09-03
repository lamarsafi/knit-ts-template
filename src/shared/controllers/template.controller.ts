import { KnitClient as Knit } from "@rbxts/knit";
const services = {
    template_services: Knit.GetService("template.service")
}

const template_controller = Knit.CreateController({
    Name: "template.controller",

    KnitInit() {
        services.template_services.message_server("this comes from a template!")
    },

    KnitStart() {

    }

})

export = template_controller