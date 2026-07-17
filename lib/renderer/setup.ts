import { componentRegistry } from "./registry";
import { ContainerRegistryEntry } from "./components/Container";
import { TextRegistryEntry } from "./components/Text";
import { ButtonRegistryEntry } from "./components/Button";
import { ImageRegistryEntry } from "./components/Image";
import { RowRegistryEntry } from "./components/Row";
import { ColumnRegistryEntry } from "./components/Column";

// Register all core visuals into the component registry
componentRegistry.register(ContainerRegistryEntry);
componentRegistry.register(TextRegistryEntry);
componentRegistry.register(ButtonRegistryEntry);
componentRegistry.register(ImageRegistryEntry);
componentRegistry.register(RowRegistryEntry);
componentRegistry.register(ColumnRegistryEntry);
