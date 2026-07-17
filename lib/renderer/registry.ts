/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

export interface RegistryComponentProps {
  id: string;
  props: Record<string, any>;
  children?: React.ReactNode;
}

export interface RegistryEntry {
  type: string;
  displayName: string;
  defaultProps: Record<string, any>;
  allowedChildren?: string[];
  render: React.ComponentType<RegistryComponentProps>;
}

class ComponentRegistry {
  private registry = new Map<string, RegistryEntry>();

  /**
   * Registers a new component with the builder rendering engine.
   */
  register(entry: RegistryEntry): void {
    if (this.registry.has(entry.type)) {
      console.warn(`Component of type "${entry.type}" is already registered. Overwriting.`);
    }
    this.registry.set(entry.type, entry);
  }

  /**
   * Retrieves a component definition by its type identifier.
   */
  get(type: string): RegistryEntry | undefined {
    return this.registry.get(type);
  }

  /**
   * Returns a list of all registered component definitions.
   */
  getAll(): RegistryEntry[] {
    return Array.from(this.registry.values());
  }

  /**
   * Resets and clears all registered components (mostly for testing).
   */
  clear(): void {
    this.registry.clear();
  }
}

// Export a singleton instance of the registry
export const componentRegistry = new ComponentRegistry();
export default componentRegistry;
