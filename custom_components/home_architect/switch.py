"""Switch platform for Home Architect."""
from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.const import EntityCategory
from homeassistant.core import HomeAssistant
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_SHOW_SIDEBAR_PANEL, DOMAIN, NAME, VERSION
from .panel import async_sync_panel, panel_enabled
from .runtime import HomeArchitectConfigEntry


async def async_setup_entry(
    hass: HomeAssistant,
    entry: HomeArchitectConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up Home Architect switch entities."""
    async_add_entities([HomeArchitectSidebarSwitch(entry)])


class HomeArchitectSidebarSwitch(SwitchEntity):
    """Switch to show or hide the Home Architect sidebar panel."""

    _attr_has_entity_name = True
    _attr_entity_category = EntityCategory.CONFIG
    _attr_icon = "mdi:dock-left"
    _attr_name = "Panneau Barre Latérale"

    def __init__(self, entry: HomeArchitectConfigEntry) -> None:
        """Initialize the sidebar panel switch."""
        self._entry = entry
        self._attr_unique_id = f"{entry.entry_id}_show_sidebar_panel"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name=NAME,
            manufacturer="SocrateMobile",
            model="Home Architect Studio",
            sw_version=VERSION,
        )

    @property
    def is_on(self) -> bool:
        """Return True if the sidebar panel is enabled."""
        return panel_enabled(self._entry)

    async def _async_set_sidebar(self, enabled: bool) -> None:
        new_options = {**self._entry.options, CONF_SHOW_SIDEBAR_PANEL: enabled}
        self.hass.config_entries.async_update_entry(self._entry, options=new_options)
        async_sync_panel(
            self.hass,
            self._entry,
            update_available=bool(self._entry.runtime_data.panel_update_badge),
        )
        self.async_write_ha_state()

    async def async_turn_on(self, **kwargs: Any) -> None:
        """Show the sidebar panel."""
        await self._async_set_sidebar(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        """Hide the sidebar panel."""
        await self._async_set_sidebar(False)
