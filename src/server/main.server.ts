import { KnitServer } from "@rbxts/knit";
import { ServerScriptService } from "@rbxts/services";

const services = ServerScriptService.FindFirstChild("TS")?.FindFirstChild("services")

assert(services, `knit.server; no services folder found`)

services.GetChildren().forEach((module : Instance, index : number) => {
    if (!module.IsA("ModuleScript")) { return; };

    require(module)
    warn(`server.${module.Name}.loaded`)

    
})

KnitServer.Start().andThen(() => {
    warn(`knit.server.start`)
})