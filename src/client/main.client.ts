import { KnitClient } from "@rbxts/knit";
import { ReplicatedStorage } from "@rbxts/services";

const controllers = ReplicatedStorage.FindFirstChild("TS")?.FindFirstChild("controllers")

assert(controllers, `knit.client; no controller folder found`)

controllers.GetChildren().forEach((module : Instance, index : number) => {
    if (!module.IsA("ModuleScript")) { return; };

    require(module)
    warn(`client.${module.Name}.loaded`)
})

KnitClient.Start().andThen(() => {
    warn(`knit.client.start`)
})